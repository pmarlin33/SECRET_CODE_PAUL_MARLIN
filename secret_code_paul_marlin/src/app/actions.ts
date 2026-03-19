'use server'

export async function getSecretAction() {
    return process.env.MON_TEXT_SECRET || "Caché! (Vérifiez votre fichier .env)";
}
