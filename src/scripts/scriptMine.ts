import { selectChavesSenhas } from "../db/querys/select/route";
import { updateAtivarChavesParaMineracao, updateStopTodosMineradores } from "../db/querys/update/route";
import { printLogsTable } from "../helpers/logs";
import { flow } from "../job/cronMine";

export async function scriptMine() {
  async function executarTarefa() {
    await updateAtivarChavesParaMineracao();

    const usuariosESenhas: { usuario: string; senha: string; arquivo: string }[] = await selectChavesSenhas();
    const agora = new Date();
    const horaAtual = agora.getHours();
    console.log(`Iniciando verificação às ${agora.toLocaleTimeString()}`);

    if (horaAtual >= 20) {
      await updateStopTodosMineradores();
      console.log("Encerrando execuções, passou das 20h.");
      return;
    }

    const execucoes = usuariosESenhas.map(async ({ usuario, senha, arquivo }) => {
      try {
        console.log(`Executando tarefa para ${usuario} às ${new Date().toLocaleTimeString()}`);
        await flow(usuario, senha, arquivo);
      } catch (err) {
        console.error(`Erro ao executar flow para ${usuario}:`, err);
      }
    });

    await Promise.allSettled(execucoes);

    const intervaloMin = 1 * 60 * 1000;
    const intervaloMax = 5 * 60 * 1000;
    const proximoIntervalo = Math.floor(Math.random() * (intervaloMax - intervaloMin + 1)) + intervaloMin;
    
    printLogsTable()
    
    console.log(`Próxima execução em ${(proximoIntervalo / 1000 / 60).toFixed(2)} minutos`);

    setTimeout(executarTarefa, proximoIntervalo);
  }

  executarTarefa();
}