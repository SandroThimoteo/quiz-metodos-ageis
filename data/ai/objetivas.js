// Questões objetivas da Prova AI: as 40 do "Simulado AI" (10 por matéria).
// Cada questão: [bloco, enunciado, alternativas, número no simulado].
// Cada alternativa: [texto, correta (1/0), explicação, âncora no resumo].
// As alternativas seguem a ordem do PDF, então a letra correta bate com o gabarito.
(function () {
  const V = "01 · Virtualização", A = "02 · Métodos Ágeis", U = "03 · Usabilidade", M = "04 · Mobile";

  const Q = [
    // ---------- Parte 1: Virtualização ----------
    [V, "Uma empresa vai montar um data center para rodar dezenas de máquinas virtuais em produção. Ela precisa de alto desempenho e baixa sobrecarga. Qual tipo de hypervisor é mais adequado?", [
      ["Tipo 1 (bare-metal), como o VMware ESXi ou o KVM, porque é instalado direto no hardware físico.", 1, "O Tipo 1 fica direto no hardware, tem baixa sobrecarga e é o padrão em data centers e nuvem.", "ai-hypervisor"],
      ["Tipo 2 (hospedado), como o Oracle VirtualBox, porque roda como aplicação sobre um SO já instalado.", 0, "Rodar sobre um SO é justamente o que dá mais sobrecarga. O Tipo 2 é para desktop, testes e ensino.", "ai-hypervisor"],
      ["Tipo 2, como o VMware Workstation, porque o acesso ao hardware é duplamente intermediado.", 0, "Acesso duplamente intermediado significa mais sobrecarga, o contrário do que se pede.", "ai-hypervisor"],
      ["Qualquer um, porque os dois tipos têm o mesmo desempenho em produção.", 0, "Os desempenhos são diferentes: Tipo 1 alto, Tipo 2 moderado/baixo.", "ai-hypervisor"],
      ["Nenhum, porque data centers de produção não usam virtualização.", 0, "Data centers e nuvens (AWS, Azure, GCP) são construídos sobre hypervisors Tipo 1.", "ai-hypervisor"]], 1],
    [V, "Um servidor físico tem 16 processadores lógicos e roda 10 VMs com 4 vCPUs cada (40 vCPUs no total). Como isso é possível?", [
      ["Não é possível. O hypervisor impede alocar mais vCPUs do que processadores reais.", 0, "É possível: isso se chama overcommitment (superalocação).", "ai-overcommit"],
      ["Cada vCPU é um núcleo físico exclusivo, emulado por software.", 0, "Se cada vCPU fosse um núcleo exclusivo, 40 vCPUs não caberiam em 16 processadores lógicos.", "ai-overcommit"],
      ["As VMs usam a memória RAM como processador quando falta CPU.", 0, "RAM não substitui CPU. Quem resolve é o escalonador do hypervisor.", "ai-overcommit"],
      ["A tecnologia SMT transforma cada núcleo em 4 processadores lógicos.", 0, "SMT/Hyper-Threading transforma cada núcleo em 2 threads lógicas, não 4.", "ai-overcommit"],
      ["Por superalocação (overcommitment): o escalonador do hypervisor aproveita a ociosidade das VMs para redistribuir o tempo de CPU. Com carga alta, porém, forma-se fila e lentidão.", 1, "As VMs passam muito tempo ociosas ou esperando I/O, e o escalonador realoca a CPU. Exagerar gera fila e lentidão.", "ai-overcommit"]], 2],
    [V, "Qual característica é exclusiva dos containers em comparação com as máquinas virtuais?", [
      ["Ter um sistema operacional convidado completo por instância.", 0, "SO convidado completo é característica da VM.", "ai-docker"],
      ["Emular o hardware físico.", 0, "Quem emula hardware é a VM.", "ai-docker"],
      ["Inicializar mais devagar que uma VM.", 0, "O container sobe mais rápido, porque não precisa iniciar um SO inteiro.", "ai-docker"],
      ["Compartilhar o kernel do sistema operacional host.", 1, "O container compartilha o kernel do host. Por isso é leve e sobe rápido.", "ai-docker"],
      ["Consumir mais recursos que uma VM.", 0, "O container consome menos recursos, justamente por compartilhar o kernel.", "ai-docker"]], 3],
    [V, "Um aluno instalou o Docker e executou docker run hello-world pela primeira vez. O que aconteceu?", [
      ["A imagem foi instalada permanentemente no kernel do host.", 0, "Imagens não são instaladas no kernel; ficam guardadas localmente pelo Docker.", "ai-docker-cmd"],
      ["Como a imagem não existia localmente, ela foi baixada do Docker Hub e executada em um container.", 1, "Na primeira execução, a imagem é baixada do Docker Hub e executada. Serve para testar a instalação.", "ai-docker-cmd"],
      ["O Docker criou um novo sistema operacional para a aplicação.", 0, "O container compartilha o kernel do host; não cria um SO novo.", "ai-docker"],
      ["O comando falhou, porque é preciso rodar docker install hello-world antes.", 0, "Esse comando não existe. O docker run já baixa a imagem se ela não existir.", "ai-docker-cmd"],
      ["O comando só listou as imagens disponíveis.", 0, "Quem lista as imagens é o docker images.", "ai-docker-cmd"]], 4],
    [V, "Com um container MySQL chamado mysqlContainer em execução, qual é o objetivo do comando docker exec -it mysqlContainer mysql -uroot -p ?", [
      ["Criar um novo container MySQL.", 0, "Criar container é com docker run. O exec entra num container que já está rodando.", "ai-docker-cmd"],
      ["Excluir o container mysqlContainer.", 0, "Excluir é com docker rm.", "ai-docker-cmd"],
      ["Conectar-se ao MySQL que está rodando dentro do container, como usuário root.", 1, "exec -it entra num container que já está rodando. Aqui, abre o cliente MySQL como root (-uroot) pedindo a senha (-p).", "ai-docker-cmd"],
      ["Baixar a imagem do MySQL do Docker Hub.", 0, "Só baixar a imagem é com docker pull.", "ai-docker-cmd"],
      ["Definir a senha do root como variável de ambiente.", 0, "A senha é definida no docker run, com -e MYSQL_ROOT_PASSWORD=senha.", "ai-docker-cmd"]], 5],
    [V, "Pelo modelo de responsabilidade compartilhada da AWS, quem aplica os patches de segurança no sistema operacional de uma instância Amazon EC2?", [
      ["A AWS, porque ela controla toda instância EC2.", 0, "A AWS cuida da segurança DA nuvem (hardware, datacenter, virtualização do host), não do SO da instância.", "ai-responsabilidade"],
      ["Ninguém, porque instâncias EC2 não recebem patches.", 0, "O SO da instância precisa de patches, como qualquer servidor.", "ai-responsabilidade"],
      ["A AWS, porque todo serviço em nuvem é protegido automaticamente.", 0, "Nada é protegido automaticamente: a segurança NA nuvem é do cliente.", "ai-responsabilidade"],
      ["Um auditor externo contratado pela AWS.", 0, "Não existe esse papel no modelo de responsabilidade compartilhada.", "ai-responsabilidade"],
      ["O cliente, porque a gestão da instância e de seus componentes internos (SO, patches, firewall do host) é responsabilidade dele.", 1, "O cliente cuida da segurança NA nuvem: SO, patches, firewall e dados.", "ai-responsabilidade"]], 6],
    [V, "Uma equipe quer construir, testar e implantar aplicações focando só no código, sem gerenciar servidores, SO ou rede. Qual modelo de serviço atende melhor?", [
      ["PaaS", 1, "No PaaS, o dev foca só no código.", "ai-nuvem-modelos"],
      ["SaaS", 0, "SaaS é o software pronto para o usuário final, usado pelo navegador.", "ai-nuvem-modelos"],
      ["IaaS", 0, "IaaS dá controle máximo, mas a equipe teria que gerenciar servidor, SO e rede.", "ai-nuvem-modelos"],
      ["On-premises", 0, "No local, a equipe gerencia toda a infraestrutura.", "ai-nuvem-modelos"],
      ["DaaS", 0, "Não é um dos três modelos de serviço estudados (IaaS, PaaS, SaaS).", "ai-nuvem-modelos"]], 7],
    [V, "Um hospital lida com dados sensíveis e decide manter os sistemas nas próprias instalações, usando virtualização para aproveitar melhor o hardware. Qual modelo de implantação ele adotou?", [
      ["Nuvem pública", 0, "Na nuvem pública, os sistemas ficam no provedor, não nas instalações do hospital.", "ai-nuvem-modelos"],
      ["Multinuvem", 0, "Multinuvem é usar vários provedores.", "ai-nuvem-modelos"],
      ["Nuvem híbrida", 0, "Híbrida combina local com nuvem pública; aqui tudo fica local.", "ai-nuvem-modelos"],
      ["No local (nuvem privada)", 1, "Manter a infraestrutura na própria empresa, com virtualização, é o modelo no local (nuvem privada). Típico de bancos e hospitais.", "ai-nuvem-modelos"],
      ["Edge computing", 0, "Não é um dos modelos de implantação estudados.", "ai-nuvem-modelos"]], 8],
    [V, "Sobre o modelo de preços da AWS, é correto afirmar que:", [
      ["A transferência de dados de entrada para a AWS é cobrada por GB.", 0, "A entrada de dados é grátis.", "ai-aws-precos"],
      ["A transferência de dados de saída para a internet é cobrada, e a de entrada geralmente não é.", 1, "Entrada grátis, saída para a internet cobrada.", "ai-aws-precos"],
      ["Todos os serviços têm custo fixo mensal, independentemente do uso.", 0, "A nuvem troca custo fixo por despesa variável: paga-se pelo que usar.", "ai-nuvem"],
      ["A autenticação MFA tem cobrança mensal por usuário.", 0, "O MFA é gratuito.", "ai-aws-precos"],
      ["Serviços ociosos são cobrados em dobro.", 0, "Não existe cobrança em dobro; ao remover a instância, o custo para.", "ai-aws-precos"]], 9],
    [V, "Sob o ponto de vista de hardware, qual requisito do processador é indispensável para a virtualização assistida por hardware?", [
      ["Ter as extensões Intel VT-x ou AMD-V, habilitadas na BIOS/UEFI.", 1, "Sem VT-x ou AMD-V habilitado na BIOS/UEFI, não há virtualização assistida por hardware.", "ai-virt-hardware"],
      ["Ter pelo menos 64 GB de cache L3.", 0, "Cache L3 não é requisito de virtualização.", "ai-virt-hardware"],
      ["Ser de arquitetura ARM.", 0, "Arquitetura ARM não é requisito; o material cita Intel VT-x e AMD-V.", "ai-virt-hardware"],
      ["Ter placa de vídeo dedicada.", 0, "Placa de vídeo não é requisito do processador para virtualizar.", "ai-virt-hardware"],
      ["Não ter Hyper-Threading (SMT).", 0, "O SMT ajuda, aproveitando unidades ociosas do núcleo; não atrapalha a virtualização.", "ai-overcommit"]], 10],

    // ---------- Parte 2: Métodos Ágeis ----------
    [A, "O Scrum usa controle empírico para lidar com problemas complexos. Quais são os três pilares do empirismo?", [
      ["Compromisso, foco e coragem.", 0, "Esses são valores do Scrum, não pilares.", "ai-scrum-pilares"],
      ["Escopo, prazo e custo.", 0, "É o triângulo da gestão de projetos tradicional.", "ai-scrum-pilares"],
      ["Transparência, inspeção e adaptação.", 1, "Os 3 pilares do empirismo são Transparência, Inspeção e Adaptação.", "ai-scrum-pilares"],
      ["Product Owner, Scrum Master e Developers.", 0, "Esses são os papéis (responsabilidades) do Scrum Team.", "ai-scrum-papeis"],
      ["Planejamento, execução e encerramento.", 0, "São fases de projeto tradicional, não pilares do Scrum.", "ai-scrum-pilares"]], 11],
    [A, "Uma equipe faz todas as retrospectivas e sempre encontra problemas de comunicação, mas nenhuma melhoria é escolhida ou aplicada nas Sprints seguintes. Qual pilar está mais comprometido?", [
      ["Transparência", 0, "Os problemas estão visíveis (são encontrados), então a transparência existe.", "ai-scrum-pilares"],
      ["Inspeção", 0, "O time inspeciona: faz as retrospectivas e encontra os problemas.", "ai-scrum-pilares"],
      ["Adaptação", 1, "O time inspeciona, mas não muda nada depois. Falta adaptação.", "ai-scrum-pilares"],
      ["Previsibilidade", 0, "Previsibilidade não é um dos 3 pilares.", "ai-scrum-pilares"],
      ["Compromisso", 0, "Compromisso é um valor do Scrum, não um pilar.", "ai-scrum-pilares"]], 12],
    [A, "Sobre a Daily Scrum, é correto afirmar que:", [
      ["Dura até 1 hora e serve para os Developers prestarem contas ao Scrum Master.", 0, "A Daily tem 15 minutos e não é prestação de contas para ninguém.", "ai-scrum-eventos"],
      ["Substitui a Sprint Review quando a Sprint é curta.", 0, "Nenhum evento substitui outro; a Review inspeciona o Incremento com os stakeholders.", "ai-scrum-eventos"],
      ["É conduzida pelo Product Owner, que distribui as tarefas do dia.", 0, "A Daily é dos Developers, que decidem como fazer o trabalho. Não há hierarquia.", "ai-scrum-papeis"],
      ["Ocorre só uma vez por semana em Sprints de duas semanas.", 0, "Como o nome diz, ela é diária.", "ai-scrum-eventos"],
      ["Dura 15 minutos e serve para os Developers inspecionarem o progresso rumo à Meta da Sprint e adaptarem o plano.", 1, "A Daily tem 15 minutos e é dos Developers, focada na Meta da Sprint. Não é relatório para chefe.", "ai-scrum-eventos"]], 13],
    [A, "Uma equipe registrou três informações: (I) \"o sistema deve emitir relatórios em tempo real\"; (II) \"o projeto deve terminar até dezembro\"; (III) \"o fornecedor entregará os servidores antes dos testes\". Elas são, respectivamente:", [
      ["Requisito, premissa e restrição.", 0, "O prazo (II) limita o projeto, então é restrição, não premissa.", "ai-requisito"],
      ["Restrição, requisito e premissa.", 0, "Emitir relatórios (I) é uma condição a atender: requisito.", "ai-requisito"],
      ["Requisito, restrição e premissa.", 1, "Requisito é uma condição a atender. Restrição limita o projeto (o prazo). Premissa é algo que se assume como verdadeiro (a entrega do fornecedor).", "ai-requisito"],
      ["Premissa, restrição e requisito.", 0, "A entrega do fornecedor (III) é assumida como verdadeira: premissa, não requisito.", "ai-requisito"],
      ["Restrição, premissa e requisito.", 0, "Está tudo trocado: I é requisito, II restrição e III premissa.", "ai-requisito"]], 14],
    [A, "Qual alternativa é uma história de usuário bem formulada?", [
      ["Criar a tabela ALERTAS no banco de dados institucional.", 0, "É uma tarefa técnica: não diz o usuário nem o valor.", "ai-historia"],
      ["RF-025: desenvolver um módulo completo de notificações.", 0, "É um requisito técnico numerado, não uma história.", "ai-historia"],
      ["Implementar um serviço assíncrono de envio de mensagens.", 0, "É uma tarefa técnica de implementação.", "ai-historia"],
      ["Como estudante, quero receber alertas antes do vencimento das atividades para evitar entregas atrasadas.", 1, "O formato \"Como… quero… para…\" mostra o usuário, a capacidade e o valor.", "ai-historia"],
      ["O sistema deverá usar uma fila de mensagens e um banco NoSQL.", 0, "É uma decisão técnica de arquitetura, não uma história.", "ai-historia"]], 15],
    [A, "O Rational Unified Process (RUP) organiza o desenvolvimento de forma iterativa e incremental. Quais são as suas quatro fases?", [
      ["Concepção, elaboração, construção e transição.", 1, "As fases do RUP são Concepção, Elaboração, Construção e Transição.", "ai-processos"],
      ["Requisitos, projeto, codificação e manutenção.", 0, "Lembra as fases do modelo cascata, não do RUP.", "ai-processos"],
      ["Backlog, Sprint, Review e Retrospectiva.", 0, "São elementos do Scrum.", "ai-scrum-eventos"],
      ["Planejamento, execução, controle e encerramento.", 0, "São fases de gestão de projetos tradicional.", "ai-processos"],
      ["Análise, design, teste e deploy.", 0, "Não são as fases do RUP.", "ai-processos"]], 16],
    [A, "Qual situação é um problema predominantemente complexo, e não apenas complicado?", [
      ["Calcular a capacidade de carga de uma ponte com normas técnicas conhecidas.", 0, "A ponte é o exemplo clássico de problema complicado: causa e efeito analisáveis.", "ai-complexo"],
      ["Corrigir uma fórmula matemática conhecida numa planilha.", 0, "Solução conhecida e reproduzível: complicado (ou até simples).", "ai-complexo"],
      ["Instalar equipamentos seguindo um projeto já validado.", 0, "Segue um projeto validado e previsível: complicado.", "ai-complexo"],
      ["Criar um aplicativo para um mercado ainda desconhecido, com usuários de comportamento imprevisível.", 1, "Num problema complexo, a causa e o efeito só são percebidos depois, e a solução exige experimentação.", "ai-complexo"],
      ["Calcular o consumo elétrico de um servidor.", 0, "Cálculo com causa e efeito analisáveis: complicado.", "ai-complexo"]], 17],
    [A, "Na primeira versão de um app, a tela de consulta de horários confundia os usuários. Na versão seguinte, a equipe reorganizou essa tela com base no feedback e também incluiu uma função nova de cancelamento de reservas. Como classificar essas mudanças?", [
      ["As duas são apenas incremento.", 0, "Reorganizar algo que já existe com base no feedback é iteração.", "ai-iterativo"],
      ["As duas são apenas iteração.", 0, "Uma função nova (cancelamento) é incremento.", "ai-iterativo"],
      ["Reorganizar a consulta é iteração; o cancelamento é incremento. A versão reúne os dois movimentos.", 1, "Iteração melhora algo que já existe. Incremento acrescenta algo novo. Uma versão pode ter os dois.", "ai-iterativo"],
      ["Reorganizar a consulta é incremento; o cancelamento é iteração.", 0, "Está invertido.", "ai-iterativo"],
      ["Nenhuma das duas, porque mudanças de interface não fazem parte do desenvolvimento ágil.", 0, "Melhorar a interface com base em feedback é exatamente o ciclo ágil.", "ai-iterativo"]], 18],
    [A, "O Grupo A entregou 10 telas novas, mas a taxa de conflitos de reservas continuou em 12%. O Grupo B entregou uma única função de bloqueio de sobreposição, e os conflitos caíram para 3%. Qual análise é a mais adequada?", [
      ["O Grupo A gerou mais valor, porque entregou mais funcionalidades.", 0, "Valor ≠ volume: 10 telas não provam valor se o problema continuou.", "ai-output"],
      ["O Grupo B mostra evidência de resultado (outcome) mais ligada ao problema, mas diferenças de contexto ainda devem ser investigadas.", 1, "Output não é outcome. O resultado ligado ao problema é a melhor evidência, mas sem afirmar causalidade antes de investigar.", "ai-output"],
      ["Os dois geraram o mesmo valor, porque trabalharam o mesmo tempo.", 0, "Tempo trabalhado é métrica de atividade, não de resultado.", "ai-metricas"],
      ["O Grupo B será sempre superior, então não é preciso investigar mais nada.", 0, "Afirmação absoluta: o contexto ainda precisa ser investigado.", "ai-output"],
      ["Quantidade de telas (output) e redução de conflitos (outcome) são a mesma métrica.", 0, "Output (saída) e outcome (resultado) são coisas diferentes.", "ai-output"]], 19],
    [A, "Na técnica de priorização MoSCoW, um requisito essencial, sem o qual a entrega não faz sentido, é classificado como:", [
      ["Should have", 0, "Should = importante, mas não essencial.", "ai-metricas"],
      ["Could have", 0, "Could = desejável.", "ai-metricas"],
      ["Won't have", 0, "Won't = agora não.", "ai-metricas"],
      ["Must have", 1, "Must have é o essencial.", "ai-metricas"],
      ["Nice to have", 0, "Não é uma categoria do MoSCoW (seria parecido com Could).", "ai-metricas"]], 20],

    // ---------- Parte 3: Usabilidade ----------
    [U, "Num teste de um portal de certidões, mediu-se a taxa de emissões corretas e o tempo gasto pelos cidadãos. Segundo a ISO 9241-11:", [
      ["Eficácia é a precisão e a completude ao atingir o objetivo; eficiência relaciona o resultado obtido aos recursos e ao tempo gastos.", 1, "É a definição da ISO 9241-11: emissões corretas medem a eficácia; o tempo mede a eficiência.", "ai-iso"],
      ["Eficácia é emitir em menos de 30 segundos; eficiência é não cometer erros.", 0, "Está invertido: tempo tem a ver com eficiência, e acertar com eficácia.", "ai-iso"],
      ["Eficácia e eficiência medem só a satisfação do usuário.", 0, "Satisfação é a terceira meta, separada das outras duas.", "ai-iso"],
      ["Eficiência é uma propriedade estética do layout.", 0, "Eficiência é resultado × recursos/tempo, não estética.", "ai-iso"],
      ["100% de eficiência garante automaticamente a eficácia.", 0, "Uma não garante a outra: ser rápido não significa acertar.", "ai-iso"]], 21],
    [U, "Qual heurística de Nielsen oferece \"saídas de emergência\" claramente marcadas, como desfazer e refazer, para o usuário abandonar estados indesejados?", [
      ["Visibilidade do status do sistema", 0, "Essa heurística é sobre informar o usuário (ex.: barra de progresso).", "ai-heuristicas"],
      ["Consistência e padrões", 0, "Trata de manter convenções iguais em toda a interface.", "ai-heuristicas"],
      ["Controle e liberdade do usuário", 1, "Desfazer/refazer e saídas de emergência são o controle e a liberdade do usuário.", "ai-heuristicas"],
      ["Reconhecimento em vez de memorização", 0, "Trata de deixar opções visíveis para o usuário não precisar lembrar.", "ai-heuristicas"],
      ["Estética e design minimalista", 0, "Trata de não poluir a tela com informação irrelevante.", "ai-heuristicas"]], 22],
    [U, "Segundo Donald Norman, qual é um exemplo de restrição cultural no design de interfaces?", [
      ["Um conector USB que não entra invertido.", 0, "É uma restrição física.", "ai-norman"],
      ["Desativar uma opção de menu que não se aplica ao contexto.", 0, "É uma restrição lógica.", "ai-norman"],
      ["Usar a cor vermelha para indicar erros e alertas críticos.", 1, "Vermelho = erro/alerta é uma convenção cultural.", "ai-norman"],
      ["Exigir autenticação de dois fatores.", 0, "É um recurso de segurança, não uma restrição de Norman.", "ai-norman"],
      ["Esconder botões secundários no cadastro.", 0, "Não é um dos tipos de restrição (física, lógica, cultural).", "ai-norman"]], 23],
    [U, "Pelo WCAG, nível AA, qual é o contraste mínimo para textos normais e para textos grandes, respectivamente?", [
      ["2:1 e 1,5:1", 0, "Valores baixos demais.", "ai-acess"],
      ["4,5:1 e 3:1", 1, "WCAG AA: 4,5:1 para texto normal e 3:1 para texto grande.", "ai-acess"],
      ["3:1 e 2:1", 0, "3:1 é o mínimo para texto grande, não para texto normal.", "ai-acess"],
      ["7:1 e 4,5:1", 0, "Esses são os valores do nível AAA, mais exigente.", "ai-acess"],
      ["10:1 e 7:1", 0, "Não são valores do WCAG.", "ai-acess"]], 24],
    [U, "Na regra 60-30-10 de distribuição de cores, os 30% devem ser aplicados em:", [
      ["Fundos gerais e áreas estruturais principais.", 0, "Fundos e estrutura são os 60%.", "ai-cores"],
      ["Botões de ação principal (CTAs) e links ativos.", 0, "CTAs e links são os 10%.", "ai-cores"],
      ["Cards, painéis laterais, barras de navegação e blocos secundários.", 1, "60% vai para os fundos, 30% para os elementos secundários e 10% para os CTAs.", "ai-cores"],
      ["Textos de rodapé e avisos legais.", 0, "Não fazem parte da divisão 60-30-10.", "ai-cores"],
      ["Animações decorativas em 3D.", 0, "Não fazem parte da divisão 60-30-10.", "ai-cores"]], 25],
    [U, "Sobre o conceito de affordance, é correto afirmar que:", [
      ["Gibson o definiu como uma propriedade de software, e Norman o restringiu a smartphones.", 0, "Gibson falou de uma propriedade física real do ambiente, não de software.", "ai-affordance"],
      ["Telas digitais têm as mesmas affordances físicas que botões mecânicos.", 0, "Na tela, a affordance é percebida (pistas visuais), não física.", "ai-affordance"],
      ["Norman rejeitou totalmente a teoria de Gibson.", 0, "Norman partiu de Gibson e propôs a affordance percebida.", "ai-affordance"],
      ["Affordance é a velocidade de processamento de uma interface.", 0, "Affordance não tem nada a ver com desempenho.", "ai-affordance"],
      ["Para Gibson, affordance é uma propriedade real do ambiente. Norman propôs a \"affordance percebida\", ou seja, as pistas visuais que comunicam ao usuário como interagir com a interface.", 1, "Gibson fala da propriedade real; Norman, da affordance percebida.", "ai-affordance"]], 26],
    [U, "No Design Centrado no Usuário, segundo Eason (1987), a pessoa que não usa o sistema diretamente, mas é afetada por ele ou influencia a decisão de compra, é o usuário:", [
      ["Primário", 0, "O primário usa direto e com frequência.", "ai-dcu"],
      ["Secundário", 0, "O secundário usa de vez em quando ou por meio de outra pessoa.", "ai-dcu"],
      ["Terciário", 1, "O usuário terciário é afetado pelo sistema ou influencia a compra.", "ai-dcu"],
      ["Administrador", 0, "Não é uma das categorias de Eason.", "ai-dcu"],
      ["Persona", 0, "Persona é um personagem fictício de pesquisa, não uma categoria de Eason.", "ai-dcu"]], 27],
    [U, "Considere o CSS abaixo, aplicado a uma tela de 700px de largura:\n\n.container { display: flex; flex-wrap: wrap; }\n.item { flex: 1 1 100%; }\n@media (min-width: 600px) { .item { flex: 1 1 48%; } }\n@media (min-width: 900px) { .item { flex: 1 1 30%; } }\n\nQuantos itens aparecerão por linha?", [
      ["1", 0, "100% (1 por linha) só vale abaixo de 600px.", "ai-responsivo"],
      ["2", 1, "700px ativa só a media query de 600px, então cada item fica com 48% e cabem 2 por linha.", "ai-responsivo"],
      ["3", 0, "30% (3 por linha) só vale a partir de 900px.", "ai-responsivo"],
      ["4", 0, "Nenhuma regra deixa o item com 25%.", "ai-responsivo"],
      ["Nenhum, porque a media query de 900px anula as outras.", 0, "A de 900px nem está ativa em 700px, e media queries não \"anulam\" a página.", "ai-responsivo"]], 28],
    [U, "Num layout com display: grid; grid-template-columns: 1fr 3fr 1fr; , qual é o resultado?", [
      ["Três colunas, sendo a central três vezes mais larga que cada coluna lateral.", 1, "fr é a fração do espaço. 1+3+1 = 5 partes, e a coluna do meio fica com 3 delas.", "ai-responsivo"],
      ["Uma coluna com 3 linhas.", 0, "grid-template-columns define colunas, e há três valores.", "ai-responsivo"],
      ["Três colunas iguais.", 0, "Seriam iguais com 1fr 1fr 1fr ou repeat(3, 1fr).", "ai-responsivo"],
      ["Cinco colunas, sendo a central maior.", 0, "São 5 frações do espaço, mas só 3 colunas.", "ai-responsivo"],
      ["Duas colunas, sendo uma três vezes maior.", 0, "Há três valores, então são três colunas.", "ai-responsivo"]], 29],
    [U, "Qual biblioteca de estilização oferece classes utilitárias (como mx-auto, p-4, bg-blue-500) que são combinadas direto no HTML, em vez de fornecer componentes prontos?", [
      ["Bootstrap", 0, "O Bootstrap oferece componentes prontos (btn btn-primary, modais).", "ai-bibliotecas"],
      ["Material-UI", 0, "O MUI oferece componentes React prontos do Material Design.", "ai-bibliotecas"],
      ["Styled-Components", 0, "Styled-Components é CSS dentro do JavaScript.", "ai-bibliotecas"],
      ["Tailwind CSS", 1, "O Tailwind é utility-first: classes utilitárias combinadas no HTML.", "ai-bibliotecas"],
      ["jQuery", 0, "jQuery é uma biblioteca JavaScript, não de estilização.", "ai-bibliotecas"]], 30],

    // ---------- Parte 4: Mobile ----------
    [M, "Considere o código Dart:\n\nclass Animal { void emitirSom() { print('Som genérico'); } }\nclass Cachorro extends Animal {\n  @override\n  void emitirSom() { print('Au au!'); }\n}\nvoid main() {\n  Animal a = Cachorro();\n  a.emitirSom();\n}\n\nQual é a saída?", [
      ["Au au!", 1, "Polimorfismo com despacho dinâmico: vale o tipo real do objeto (Cachorro), sem erro de compilação.", "ai-dart-poo"],
      ["Som genérico", 0, "Quem manda é o tipo real do objeto, não o tipo declarado (Animal).", "ai-dart-poo"],
      ["Erro de compilação, porque a variável é do tipo Animal.", 0, "Cachorro é um Animal, então a atribuição é válida.", "ai-dart-poo"],
      ["Erro em tempo de execução.", 0, "O código roda normalmente.", "ai-dart-poo"],
      ["Som genérico Au au!", 0, "O método sobrescrito não chama o da classe pai (não há super.emitirSom()).", "ai-dart-poo"]], 31],
    [M, "Uma classe ContaBancaria declara o atributo double _saldo; e o método double getSaldo() => _saldo; . Num arquivo diferente, o aluno escreve print(conta.saldo); . O que acontece?", [
      ["Imprime o saldo normalmente.", 0, "O atributo se chama _saldo; saldo não existe.", "ai-dart-poo"],
      ["Imprime null.", 0, "Não chega a rodar: é erro de compilação.", "ai-dart-poo"],
      ["Dá erro de compilação, porque saldo não existe. O correto é chamar conta.getSaldo().", 1, "_saldo é privado ao arquivo, e saldo não existe. É preciso usar o getter.", "ai-dart-poo"],
      ["O Dart remove o underline automaticamente.", 0, "O _ faz parte do nome e marca o membro como privado.", "ai-dart-poo"],
      ["Imprime 0.0.", 0, "Não chega a rodar: é erro de compilação.", "ai-dart-poo"]], 32],
    [M, "Considere a classe:\n\nclass Produto {\n  String? nome; double? preco;\n  Produto({this.nome, this.preco});\n}\n\nQual chamada está correta?", [
      ["Produto('Mouse', 50)", 0, "Os parâmetros estão entre {}, então são nomeados: passar só os valores dá erro.", "ai-dart-construtores"],
      ["Produto(this.nome = 'Mouse')", 0, "this. só é usado na declaração do construtor, não na chamada.", "ai-dart-construtores"],
      ["Produto.nome('Mouse')", 0, "Isso chamaria um construtor nomeado Produto.nome, que não existe.", "ai-dart-construtores"],
      ["new Produto['Mouse', 50]", 0, "Colchetes não chamam construtor.", "ai-dart-construtores"],
      ["Produto(nome: 'Mouse', preco: 50)", 1, "Parâmetros entre {} são nomeados e precisam de nome: e preco: na chamada.", "ai-dart-construtores"]], 33],
    [M, "Num StatefulWidget, o método createState() deve retornar um objeto de qual tipo?", [
      ["Widget", 0, "Quem retorna Widget é o build().", "ai-widgets"],
      ["void", 0, "createState() precisa retornar o objeto de estado.", "ai-widgets"],
      ["StatefulWidget", 0, "O StatefulWidget é a própria classe que chama createState().", "ai-widgets"],
      ["State<NomeDoWidget>", 1, "createState() retorna State<NomeDoWidget>, onde fica o build().", "ai-widgets"],
      ["BuildContext", 0, "BuildContext é recebido pelo build(), não retornado pelo createState().", "ai-widgets"]], 34],
    [M, "Numa Row, qual valor de mainAxisAlignment distribui o espaço de forma igual entre os itens e também nas bordas?", [
      ["MainAxisAlignment.start", 0, "start junta os itens no começo.", "ai-widgets"],
      ["MainAxisAlignment.spaceBetween", 0, "spaceBetween deixa espaço só entre os itens, não nas bordas.", "ai-widgets"],
      ["MainAxisAlignment.spaceAround", 0, "spaceAround deixa a borda com metade do espaço.", "ai-widgets"],
      ["MainAxisAlignment.spaceEvenly", 1, "spaceEvenly deixa espaço igual em todo lugar, inclusive nas bordas.", "ai-widgets"],
      ["MainAxisAlignment.center", 0, "center junta os itens no meio.", "ai-widgets"]], 35],
    [M, "Qual é o comportamento de um ElevatedButton com onPressed: null?", [
      ["Gera erro de compilação.", 0, "onPressed aceita null; é assim que se desabilita o botão.", "ai-widgets"],
      ["O botão aparece desabilitado.", 1, "Com onPressed: null, o botão fica desabilitado.", "ai-widgets"],
      ["O botão some da tela.", 0, "Ele continua visível, só que desabilitado.", "ai-widgets"],
      ["O app fecha quando o botão é tocado.", 0, "Tocar num botão desabilitado não faz nada.", "ai-widgets"],
      ["O botão executa o build() novamente.", 0, "Quem reconstrói a tela é o setState(), não o botão.", "ai-widgets"]], 36],
    [M, "No app Livraria (Flutter + Supabase), a lista de livros aparece vazia e sem nenhuma mensagem de erro, mesmo com dados cadastrados na tabela. Qual é a causa mais provável?", [
      ["O Row Level Security (RLS) está ativado, mas não há política de leitura (select) para o papel anon.", 1, "RLS ativado sem política faz a API não retornar nenhuma linha, sem erro.", "ai-rls"],
      ["Falta a permissão de INTERNET no modo debug.", 0, "No debug a permissão já vem liberada; ela só falta no modo release (e daria SocketException).", "ai-telas-flutter"],
      ["A chave estrangeira autor_id está com o tipo errado.", 0, "Problema nas FKs dá erro (PGRST200), não lista vazia.", "ai-problemas"],
      ["O FutureBuilder não aceita listas.", 0, "O FutureBuilder aceita qualquer Future, inclusive Future<List<Livro>>.", "ai-telas-flutter"],
      ["O PostgreSQL não suporta tabelas com mais de 5 linhas.", 0, "Afirmação absurda: o PostgreSQL suporta milhões de linhas.", "ai-supabase-arq"]], 37],
    [M, "Qual chave do Supabase nunca deve ser colocada no código do aplicativo?", [
      ["A anon public key, porque ela é privada.", 0, "A anon key é pública e é ela que vai no app.", "ai-rls"],
      ["A publishable key.", 0, "A publishable key pode ir no app, como a anon key.", "ai-rls"],
      ["A Project URL.", 0, "A URL é necessária no Supabase.initialize e não é secreta.", "ai-supabase-codigo"],
      ["A service_role, porque ela ignora o RLS e dá acesso total ao banco.", 1, "A service_role ignora o RLS. No app vai só a anon key (ou publishable key).", "ai-rls"],
      ["Nenhuma, porque todas podem ficar no app.", 0, "A service_role nunca pode ficar no app.", "ai-rls"]], 38],
    [M, "O que faz a consulta abaixo?\n\n_client.from('livro').select('*, autor(*), editora(*)').order('titulo');", [
      ["Apaga os livros sem autor.", 0, "select só lê dados; não apaga nada.", "ai-supabase-codigo"],
      ["Busca todas as colunas de livro e, usando as chaves estrangeiras, traz junto os dados completos do autor e da editora de cada livro, ordenados pelo título.", 1, "É um JOIN automático pelas FKs autor_id e editora_id.", "ai-supabase-codigo"],
      ["Cria as tabelas autor e editora.", 0, "Tabelas são criadas com SQL (create table), não com select.", "ai-supabase-arq"],
      ["Busca só os títulos dos livros.", 0, "O * traz todas as colunas, e autor(*)/editora(*) trazem os dados relacionados.", "ai-supabase-codigo"],
      ["Insere um livro novo com autor e editora.", 0, "Inserir seria com insert.", "ai-problemas"]], 39],
    [M, "No main.dart do app, por que se chama WidgetsFlutterBinding.ensureInitialized() antes de await Supabase.initialize(...)?", [
      ["Para desativar o hot reload.", 0, "Não tem relação com o hot reload.", "ai-supabase-codigo"],
      ["Não é necessário. É só uma convenção opcional.", 0, "É obrigatório antes de usar await com plugins no main.", "ai-supabase-codigo"],
      ["Para criar as tabelas no Supabase.", 0, "As tabelas são criadas no banco, não pelo app.", "ai-supabase-arq"],
      ["Para trocar o tema do MaterialApp.", 0, "O tema é definido no ThemeData do MaterialApp.", "ai-supabase-codigo"],
      ["Porque o main é assíncrono e precisa inicializar o binding do Flutter antes de usar plugins e serviços. Só depois disso o runApp é chamado.", 1, "O main é async e usa um plugin antes do runApp, então é preciso inicializar o binding primeiro.", "ai-supabase-codigo"]], 40]
  ];

  registrar('ai', 'objetivas', Q.map(([bloco, enunciado, alts, num]) => ({
    id: num,
    bloco,
    enunciado,
    origem: `Questão ${num} do simulado`,
    alternativas: alts.map(([texto, correta, explicacao, ancora]) => ({ texto, correta: !!correta, explicacao, ancora }))
  })));
})();
