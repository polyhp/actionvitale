<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\AdminInvitationMail;
use App\Models\AdminInvitation;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Throwable;

class AdminUserController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Admins/Index', [
            'admins' => User::whereIn('role', ['super_admin', 'gestionnaire'])
                ->latest()
                ->get(['id', 'name', 'email', 'role', 'created_at']),
            'invitations' => AdminInvitation::with('inviter')
                ->whereNull('accepted_at')
                ->latest()
                ->get()
                ->map(fn($inv) => [
                    'id'         => $inv->id,
                    'email'      => $inv->email,
                    'role'       => $inv->role,
                    'inviter'    => $inv->inviter?->name,
                    'expires_at' => $inv->expires_at->format('d/m/Y H:i'),
                    'expired'    => $inv->expires_at->isPast(),
                    'setup_url'  => route('admin.invitation.show', ['token' => $inv->token]),
                ]),
        ]);
    }

    public function invite(Request $request)
    {
        $data = $request->validate([
            'email' => 'required|email|max:255|unique:users,email',
            'role'  => 'required|in:super_admin,gestionnaire',
        ], [
            'email.unique' => 'Un compte utilisateur existe déjà avec cet e-mail.',
        ]);

        $invitation = AdminInvitation::updateOrCreate(
            ['email' => $data['email']],
            [
                'role'        => $data['role'],
                'token'       => Str::random(48),
                'invited_by'  => $request->user()->id,
                'accepted_at' => null,
                'expires_at'  => now()->addDays(7),
            ]
        );

        try {
            Mail::to($invitation->email)->send(new AdminInvitationMail($invitation));
            return back()->with('success', "Invitation envoyée par e-mail à {$invitation->email}.");
        } catch (Throwable $e) {
            Log::error('Erreur envoi invitation admin : ' . $e->getMessage());
            return back()->with('success', "Invitation créée (lien copiable dans le tableau). Envoi mail : " . $e->getMessage());
        }
    }

    public function destroyInvitation(AdminInvitation $invitation)
    {
        $invitation->delete();
        return back()->with('success', 'Invitation annulée.');
    }

    public function showAccept(string $token)
    {
        $invitation = AdminInvitation::where('token', $token)->firstOrFail();

        if (! $invitation->isValid()) {
            return Inertia::render('Admin/InvitationAccept', [
                'invitation' => null,
                'invalid'    => true,
            ]);
        }

        return Inertia::render('Admin/InvitationAccept', [
            'invitation' => [
                'email' => $invitation->email,
                'role'  => $invitation->role,
                'token' => $invitation->token,
            ],
            'invalid' => false,
        ]);
    }

    public function accept(Request $request, string $token)
    {
        $invitation = AdminInvitation::where('token', $token)->firstOrFail();

        if (! $invitation->isValid()) {
            return back()->withErrors(['token' => 'Cette invitation a expiré ou a déjà été utilisée.']);
        }

        $data = $request->validate([
            'prenom'   => 'required|string|max:100',
            'nom'      => 'required|string|max:100',
            'password' => 'required|string|min:8|confirmed',
        ]);

        $user = User::create([
            'name'     => trim("{$data['prenom']} {$data['nom']}"),
            'email'    => $invitation->email,
            'role'     => $invitation->role,
            'password' => Hash::make($data['password']),
        ]);

        $invitation->update(['accepted_at' => now()]);

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('admin.dashboard')
            ->with('success', 'Bienvenue dans l\'administration ACTION VITALE !');
    }
}
