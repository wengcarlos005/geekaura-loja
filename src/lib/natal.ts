// Campanha de Natal: de 1º de novembro até o dia 25 de dezembro (data de Brasília), a home abre com
// o slide de presentes e amigo secreto. Depois do Natal, tudo volta ao normal sozinho, sem deploy.
export function emCampanhaDeNatal(agora = Date.now()): boolean {
  const d = new Date(agora - 3 * 3600_000);
  const mes = d.getUTCMonth() + 1, dia = d.getUTCDate();
  return mes === 11 || (mes === 12 && dia <= 25);
}
