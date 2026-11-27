<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class AdminMiddleware
{
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        if (! $request->user()) {
            return redirect()->route('admin.login');
        }

        $allowed = count($roles) ? $roles : ['super_admin', 'gestionnaire'];

        if (! in_array($request->user()->role, $allowed)) {
            abort(403, 'Accès réservé à l\'administration.');
        }

        return $next($request);
    }
}
