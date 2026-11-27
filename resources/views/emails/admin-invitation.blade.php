<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Invitation Administration — ACTION VITALE</title>
</head>
<body style="margin:0;padding:0;background-color:#F4F7FC;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1F2937;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="padding:32px 16px;">
        <tr>
            <td align="center">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#FFFFFF;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(7,27,77,0.10);">
                    <tr>
                        <td style="background:linear-gradient(135deg,#071B4D 0%,#0B2A6E 100%);padding:28px;text-align:center;">
                            <div style="display:inline-block;background-color:#F26A1B;color:#FFFFFF;font-weight:900;font-size:18px;padding:8px 16px;border-radius:10px;margin-bottom:10px;">
                                ACTION VITALE
                            </div>
                            <h1 style="margin:0;color:#FFFFFF;font-size:20px;">Invitation Administrateur</h1>
                        </td>
                    </tr>
                    <tr>
                        <td style="padding:28px;font-size:14px;line-height:1.6;">
                            <p>Bonjour,</p>
                            <p>
                                Vous avez été invité(e) à rejoindre l'espace d'administration d'<strong>ACTION VITALE</strong>
                                en tant que <strong>{{ $invitation->role === 'super_admin' ? 'Super Administrateur' : 'Gestionnaire' }}</strong>.
                            </p>
                            <p>Cliquez sur le bouton ci-dessous pour configurer votre compte (nom, prénom et mot de passe) :</p>
                            <p style="text-align:center;margin:28px 0;">
                                <a href="{{ $url }}" style="display:inline-block;background-color:#F26A1B;color:#FFFFFF;font-weight:700;text-decoration:none;padding:14px 28px;border-radius:12px;">
                                    Configurer mon compte
                                </a>
                            </p>
                            <p style="font-size:12px;color:#6B7280;">
                                Ce lien est valable jusqu'au {{ $invitation->expires_at->format('d/m/Y à H:i') }}.
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
