// Resumo: Prova AI (Avaliação Integrada), ADS 4º BN, 2º sem/2026.
// Baseado no "Resumão AI" (4 matérias, 10 questões de cada na prova).
// Todos os ids começam com "ai-" para não colidir com as âncoras de outras matérias.
registrar('ai', 'resumo', [
  {
    id: "ai-abertura", num: "", titulo: "Como é a prova",
    secoes: [
      { id: "ai-formato", titulo: "Formato e nota",
        html: `<p><strong>40 questões, 10 de cada matéria:</strong> Virtualização, Métodos Ágeis, Usabilidade e Mobile. Cada matéria pesa cerca de 25% da prova, então vale distribuir o tempo de estudo por igual.</p>
<p><strong>Como a AI conta (provável):</strong> N2 = (AF + AI) / 2 → Média = (N1 + N2) / 2. Quem fica abaixo de 6,0 faz N3, com o mesmo conteúdo da AI. <em>Essa regra veio de um aviso de um semestre anterior e não foi confirmada para este.</em></p>
<p><strong>Fontes:</strong> materiais do Classroom do semestre todo, incluindo as aulas de outubro e novembro, depois da N1.</p>`,
        pegadinha: "Os assuntos marcados com ★ no resumo são os que aparecem em questionários e revisões: têm mais chance de cair." }
    ]
  },

  // ---------------- 01 · VIRTUALIZAÇÃO ----------------
  {
    id: "ai-virt", num: "01", titulo: "Serviços de Virtualização Computacional",
    secoes: [
      { id: "ai-virt-fund", titulo: "Fundamentos",
        html: `<ul>
<li><strong>Virtualização:</strong> cria versões virtuais de recursos físicos (servidor, SO, disco, rede) por meio de uma <strong>camada de abstração</strong> entre o hardware e o software.
<ul><li><strong>Abstração:</strong> a VM não "vê" o hardware real.</li>
<li><strong>Isolamento:</strong> uma falha numa VM não afeta as outras.</li>
<li><strong>Compartilhamento:</strong> o <strong>hypervisor</strong> divide CPU, RAM, disco e rede entre as VMs.</li></ul></li>
<li><strong>Máquina virtual (guest/convidado):</strong> um computador emulado que existe como um conjunto de arquivos dentro do <strong>host (hospedeiro)</strong>.</li>
<li><strong>Os 4 subsistemas:</strong> CPU, memória, disco e rede. Eles precisam ter <strong>folga</strong>: perto de 100% de uso, o desempenho cai.</li>
<li><strong>Software necessário:</strong> BIOS habilitada, hypervisor, SO host, SO guest, drivers, aplicações, ferramentas de orquestração/gestão e rede/storage definidos por software.</li>
</ul>` },
      { id: "ai-virt-hardware", titulo: "Hardware necessário",
        html: `<ul>
<li><strong>CPU</strong> com <strong>Intel VT-x / AMD-V</strong>, habilitado na BIOS/UEFI ("Intel Virtualization Technology" / "SVM Mode"). Sem isso não há virtualização assistida por hardware.</li>
<li><strong>RAM</strong>, o recurso mais crítico: precisa cobrir a soma das VMs + hypervisor (+ SO host no Tipo 2).</li>
<li><strong>Disco</strong>, o principal gargalo de I/O (IOPS): o ideal é SSD NVMe, SAN ou NAS.</li>
<li><strong>Rede:</strong> 10 Gbps+ e várias NICs para separar o tráfego de gestão, das VMs e do storage.</li>
</ul>` },
      { id: "ai-hypervisor", titulo: "Hypervisors: Tipo 1 × Tipo 2 ★",
        html: `<table><thead><tr><th></th><th>Tipo 1 – Bare-metal (nativo)</th><th>Tipo 2 – Hospedado</th></tr></thead><tbody>
<tr><td>Instalação</td><td>Direto no hardware</td><td>Como app dentro de um SO</td></tr>
<tr><td>Desempenho</td><td>Alto, com baixa sobrecarga</td><td>Moderado/baixo, com alta sobrecarga</td></tr>
<tr><td>Uso</td><td>Data center, nuvem, produção</td><td>Desktop, testes, ensino</td></tr>
<tr><td>Exemplos</td><td>VMware ESXi, Hyper-V Server, KVM, XenServer (base da AWS, Azure, GCP, OCI)</td><td>VirtualBox, VMware Workstation, Parallels</td></tr>
</tbody></table>` },
      { id: "ai-virt-pontos", titulo: "Benefícios, problemas e mitos",
        html: `<ul>
<li><strong>Benefícios:</strong> consolidação de hardware, redução de CAPEX/OPEX, isolamento, provisionamento ágil, migração e alta disponibilidade, <strong>TI verde</strong> (menos servidores = menos energia e refrigeração).</li>
<li><strong>Problemas:</strong> sobrecarga sob alta carga, custos ocultos de licença, mais complexidade, <strong>o hypervisor vira ponto único de ataque</strong> e um <strong>crash do host derruba todas as VMs</strong>.</li>
<li><strong>Virtualizar não elimina analistas.</strong> O trabalho é redistribuído: menos foco em hardware, mais em arquitetura, automação e otimização.</li>
<li><strong>Quantas VMs cabem num host?</strong> Depende de núcleos, RAM, desempenho de disco, banda de rede e <strong>tipo de carga</strong>. Cargas leves (DNS, proxy) permitem muitas VMs; cargas pesadas (banco de dados, renderização) permitem poucas.</li>
</ul>` },
      { id: "ai-overcommit", titulo: "Overcommitment, SMT e discos",
        html: `<ul>
<li><strong>Overcommitment (superalocação de CPU):</strong> a soma das vCPUs passa do total de núcleos reais. Funciona porque as VMs ficam muito tempo ociosas ou esperando I/O, e o <strong>escalonador do hypervisor</strong> redistribui o tempo de CPU. Se exagerar, forma fila, lentidão e gargalo.</li>
<li><strong>SMT / Hyper-Threading:</strong> 1 núcleo físico roda <strong>2 threads lógicas</strong> (4 núcleos = 8 threads), aproveitando unidades ociosas do núcleo.</li>
<li><strong>RAID 6 com 16 HDDs ≈ 1,5 GB/s × NVMe PCIe 4.0 x4 ≈ 7 GB/s.</strong> O RAID tem tolerância a falhas; o NVMe é mais rápido, mas não tem tolerância.</li>
<li>Do mais lento ao mais rápido: HDD externo &lt; HDD interno &lt; SSD &lt; RAID &lt; NVMe.</li>
</ul>`,
        pegadinha: "SMT transforma cada núcleo em <strong>2</strong> processadores lógicos, não em 4." },
      { id: "ai-docker", titulo: "Containers e Docker ★ (questionário AF6)",
        html: `<ul>
<li><strong>Container:</strong> ambiente de execução isolado que <strong>compartilha o kernel do host</strong>. Por isso é leve e sobe rápido.</li>
<li><strong>VM × Container:</strong> a VM tem um SO convidado completo e emula hardware. O container compartilha o kernel, sobe rápido, é portável e escala com mais eficiência.</li>
<li><strong>Imagem:</strong> pacote <strong>imutável</strong> com tudo que o app precisa. Ela <strong>vira container em tempo de execução</strong>.</li>
<li><strong>Docker Hub</strong> = repositório de imagens. <strong>Docker Engine</strong> = cria e gerencia containers. <strong>Docker Desktop</strong> = interface gráfica local, instalada por instalador gráfico. No Windows, usa <strong>Hyper-V</strong> (ou WSL2). Roda em Linux, Windows e macOS.</li>
<li>Vários containers MySQL (mysqlA, mysqlB…) mostram que containers são <strong>isolados e independentes</strong>.</li>
</ul>` },
      { id: "ai-docker-cmd", titulo: "Comandos Docker",
        html: `<table><thead><tr><th>Comando</th><th>O que faz</th></tr></thead><tbody>
<tr><td><code>docker run hello-world</code></td><td>Na 1ª vez, <strong>baixa a imagem do Docker Hub e executa</strong>. Na 2ª vez, usa a imagem local e cria/roda um novo container. Serve para testar a instalação.</td></tr>
<tr><td><code>docker ps</code> / <code>docker ps -a</code></td><td>Lista os containers em execução / todos</td></tr>
<tr><td><code>docker images</code></td><td>Lista as imagens baixadas</td></tr>
<tr><td><code>docker pull img</code></td><td>Só baixa a imagem</td></tr>
<tr><td><code>docker exec -it nome bash</code></td><td>Abre o terminal de um container em execução</td></tr>
<tr><td><code>docker exec -it mysqlContainer mysql -uroot -p</code></td><td>Entra no MySQL que está rodando no container, como root</td></tr>
<tr><td><code>docker run --name mysqlContainer -e MYSQL_ROOT_PASSWORD=senha -d mysql:9.3.0</code></td><td>Sobe o MySQL. <code>-e</code> define variável de ambiente (a senha do root); <code>-d</code> roda em segundo plano</td></tr>
<tr><td><code>docker run -it python:latest</code></td><td>Container interativo com Python</td></tr>
<tr><td><code>docker rm</code></td><td>Exclui um container parado</td></tr>
<tr><td><code>docker --help</code></td><td>Ajuda geral</td></tr>
</tbody></table>` },
      { id: "ai-nuvem", titulo: "Computação em Nuvem ★ (questionário AF7)",
        html: `<ul>
<li><strong>Nuvem × tradicional:</strong> autoatendimento, escalabilidade e menor <em>time-to-market</em>.
<ul><li>Troca <strong>CAPEX (despesa de capital) por despesa variável</strong> ("pague pelo que usar").</li>
<li><strong>Economia de escala:</strong> custo menor porque é dividido entre milhares de clientes.</li></ul></li>
<li><strong>TCO:</strong> compara o custo local × AWS, incluindo custos <strong>diretos e indiretos</strong>.</li>
<li><strong>Tolerância a falhas:</strong> redundância que mantém o serviço no ar mesmo com componentes falhando.</li>
<li><strong>Escalabilidade:</strong> atende demanda crescente, mas <strong>não garante disponibilidade total</strong>.</li>
<li><strong>Elasticidade:</strong> adapta a capacidade dinamicamente.</li>
</ul>` },
      { id: "ai-nuvem-modelos", titulo: "Modelos de implantação e de serviço",
        html: `<p><strong>Implantação:</strong></p>
<ul>
<li><strong>Nuvem:</strong> tudo roda na nuvem.</li>
<li><strong>Híbrida:</strong> local + nuvem pública.</li>
<li><strong>No local / nuvem privada:</strong> dentro da própria empresa, com virtualização. Típico de bancos e hospitais.</li>
<li><strong>Multinuvem:</strong> vários provedores.</li>
</ul>
<p><strong>Serviço:</strong></p>
<ul>
<li><strong>IaaS:</strong> máximo controle (servidor, rede, SO).</li>
<li><strong>PaaS:</strong> o dev foca só no código.</li>
<li><strong>SaaS:</strong> usuário final usa pelo navegador (e-mail, documentos).</li>
</ul>` },
      { id: "ai-responsabilidade", titulo: "Responsabilidade compartilhada (AWS)",
        html: `<ul>
<li><strong>AWS = segurança <em>DA</em> nuvem:</strong> datacenters, hardware, virtualização do host, infraestrutura física.</li>
<li><strong>Cliente = segurança <em>NA</em> nuvem:</strong> SO da instância EC2, patches, firewall do host, <strong>criptografia dos dados</strong>, permissões de acesso.</li>
</ul>`,
        pegadinha: "Patch do SO de uma instância EC2 é do <strong>cliente</strong>, não da AWS." },
      { id: "ai-aws-precos", titulo: "Preços da AWS, EC2 e Linux",
        html: `<ul>
<li>Os 3 fatores de custo são <strong>computação, armazenamento e transferência de dados</strong>.</li>
<li><strong>Entrada de dados é grátis. Saída para a internet é cobrada.</strong></li>
<li><strong>MFA é gratuito.</strong></li>
<li><strong>Calculadora de Custos</strong> para estimar gastos. Monitore o <strong>painel de faturamento</strong>: passou do nível gratuito, cobra o preço padrão.</li>
<li><strong>Nível gratuito (1º ano):</strong> 750 h/mês de t2.micro, 30 GiB de EBS, AMIs qualificadas.</li>
<li><strong>EC2</strong> = capacidade computacional escalável sob demanda. Ao <strong>remover a instância</strong>, os custos param.</li>
<li><strong>Linux:</strong> RedHat: <code>dnf clean all</code>, <code>dnf -y update</code>, <code>dnf -y autoremove</code>. Debian: <code>apt update &amp;&amp; apt -y full-upgrade</code>. Prefira versões <strong>LTS</strong> (ex.: Ubuntu LTS).</li>
<li><strong>Banco de dados:</strong> consulte o site <strong>DB-Engines</strong> para comparar opções.</li>
</ul>` },
      { id: "ai-gabaritos-af", titulo: "Gabaritos AF7 (Nuvem) e AF6 (Docker)",
        html: `<p><strong>AF7 (Nuvem):</strong> 1b · 2c · 3b · 4c · 5b · 6c · 7b · 8b · 9D · 10C · 11D · 12C · 13D · 14B · 15B · 16B · 17D · 18a · 19b · 20b · 21a · 22d · 23b · 24c · 25b · 26c · 27b · 28a · 29b · 30a · 31d · 32b · 33b · 34b · 35b · 36b</p>
<p><strong>AF6 (Docker):</strong> 1B · 2B · 3D · 4D · 5B · 6C · 7A · 8C · 9C · 10C · 11C · 12C · 13C · 14D · 15C · 16C · 17C · 18A · 19C · 20C · 21C · 22C · 23B · 24B · 25C · 26C · 27C · 28C · 29C · 30D · 31C · 32C · 33C · 34C · 35B · 36C</p>
<p><em>Gabaritos montados a partir do conteúdo. Confira com o gabarito do professor se ele publicar.</em></p>` }
    ]
  },

  // ---------------- 02 · MÉTODOS ÁGEIS ----------------
  {
    id: "ai-ageis", num: "02", titulo: "Métodos Ágeis de Desenvolvimento",
    secoes: [
      { id: "ai-crise", titulo: "Crise do Software e CHAOS",
        html: `<ul>
<li><strong>Crise do Software:</strong> projetos com <strong>atraso, custo alto e resultado inadequado</strong>. A Engenharia de Software surgiu para organizar requisitos, arquitetura, desenvolvimento, testes, implantação e manutenção.</li>
<li><strong>Relatório CHAOS (anos 1990):</strong> mostrou muitos projetos fracassados ou problemáticos. É <strong>evidência histórica condicionada ao contexto da pesquisa</strong> (amostra, método, época), não uma taxa universal nem atual.</li>
<li>Causas típicas de retrabalho: <strong>requisitos ambíguos, validação tardia e integração adiada</strong>.</li>
</ul>` },
      { id: "ai-requisito", titulo: "Requisito × restrição × premissa ★",
        html: `<ul>
<li><strong>Requisito:</strong> condição a atender ("emitir relatório em tempo real").</li>
<li><strong>Restrição:</strong> limita as opções do projeto ("terminar até dezembro").</li>
<li><strong>Premissa:</strong> algo considerado verdadeiro para planejar ("o fornecedor entrega os servidores antes dos testes").</li>
<li>Uma premissa instável deve ser <strong>monitorada e tratada como risco</strong>.</li>
</ul>` },
      { id: "ai-historia", titulo: "História de usuário",
        html: `<p>Formato: "<strong>Como</strong> [usuário], <strong>quero</strong> [capacidade] <strong>para</strong> [benefício]". Relaciona necessidade, usuário e <strong>valor</strong>. É um lembrete para uma conversa, não uma especificação técnica.</p>
<ul>
<li>✅ "Como estudante, quero receber alertas para evitar entregas atrasadas."</li>
<li>❌ "Criar tabela de alertas no banco de dados" (isso é tarefa técnica, não história).</li>
</ul>` },
      { id: "ai-processos", titulo: "RUP, cascata e ágil",
        html: `<ul>
<li><strong>RUP (Rational Unified Process):</strong> iterativo e incremental. As <strong>4 fases</strong> são <strong>Concepção, Elaboração, Construção e Transição</strong>. Mantém papéis, disciplinas, artefatos e <strong>foco em riscos e arquitetura</strong>. Serve bem para sistemas regulados ou complexos que precisam de documentação.</li>
<li><strong>Tradicional (cascata):</strong> fases sequenciais, escopo fixo, muita documentação, feedback tardio. Funciona bem em problemas <strong>previsíveis</strong>.</li>
<li><strong>Ágil:</strong> para problemas <strong>complexos e incertos</strong>. Entregas curtas, feedback frequente, adaptação.</li>
</ul>` },
      { id: "ai-complexo", titulo: "Complicado × complexo ★ (aula 3)",
        html: `<table><thead><tr><th>Complicado (ex.: projetar uma ponte)</th><th>Complexo (ex.: plataforma digital)</th></tr></thead><tbody>
<tr><td>Pode ser decomposto em partes</td><td>Depende das interações</td></tr>
<tr><td>Exige especialização</td><td>Exige experimentação</td></tr>
<tr><td>Causa e efeito analisáveis</td><td>Causa e efeito só percebidos depois</td></tr>
<tr><td>Solução reproduzível</td><td>Solução depende do contexto</td></tr>
</tbody></table>
<ul>
<li>Visão <strong>preditiva</strong> (definir → executar → controlar → entregar no fim) × visão <strong>adaptativa</strong> (hipótese → entrega parcial → observar → ajustar).</li>
<li>"<strong>O plano é uma hipótese, não uma garantia.</strong>"</li>
</ul>` },
      { id: "ai-incerteza", titulo: "Incerteza e adaptação",
        html: `<ul>
<li><strong>Incerteza:</strong> de negócio, usuário, tecnologia, execução, organização e ambiente.</li>
<li><strong>Cone da incerteza:</strong> as estimativas variam muito no início e a faixa diminui com dados reais.</li>
<li>Reduza com protótipos, provas de conceito, experimentos e entregas incrementais.</li>
<li><strong>Conhecimento validado:</strong> uma opinião só vira evidência quando é testada na realidade.</li>
<li><strong>Adaptar ≠ improvisar.</strong> Adaptar é decidir com base em novas evidências, com objetivos e critérios claros.</li>
<li><strong>Agilidade ≠ pressa.</strong> Não é eliminar documentação, nem aceitar toda mudança, nem abandonar o planejamento. É <strong>responder com disciplina às evidências</strong>.</li>
</ul>` },
      { id: "ai-output", titulo: "Output × outcome, MVP e desperdício ★",
        html: `<ul>
<li><strong>Output (saída):</strong> tela criada, tarefa concluída. <strong>Outcome (resultado):</strong> menos erros, mais satisfação. <strong>Entrega não significa valor.</strong></li>
<li><strong>Valor ≠ volume:</strong> "10 telas novas" não provam valor. O que conta é a <strong>evidência de resultado</strong> ligada ao problema (ex.: conflitos de reserva caíram de 12% para 3%), sem afirmar causalidade sem investigar o contexto.</li>
<li><strong>Produto mínimo (MVP):</strong> tem o necessário para testar uma hipótese. "Mínimo" não quer dizer defeituoso.</li>
<li><strong>Desperdício (Lean):</strong> consumir recursos sem gerar valor ou aprendizado. Ex.: funcionalidades não usadas, esperas, retrabalho, trabalho parcialmente concluído, defeitos, reuniões e documentação sem utilidade.</li>
<li><strong>Muito trabalho simultâneo (WIP)</strong> aumenta o tempo de conclusão: "começar menos ajuda a terminar mais".</li>
</ul>` },
      { id: "ai-manifesto", titulo: "Manifesto Ágil: 4 valores e 12 princípios",
        html: `<p>Valorizamos mais:</p>
<ol>
<li><strong>Indivíduos e interações</strong> do que processos e ferramentas</li>
<li><strong>Software funcionando</strong> do que documentação abrangente</li>
<li><strong>Colaboração com o cliente</strong> do que negociação de contratos</li>
<li><strong>Responder a mudanças</strong> do que seguir um plano</li>
</ol>
<p>Os itens da direita também têm valor; só valorizamos mais os da esquerda.</p>
<p><strong>12 princípios, em 4 grupos:</strong></p>
<ol>
<li><strong>Entrega de valor:</strong> entregas contínuas, aceitar mudanças, entregar com frequência, <strong>software funcionando como principal medida de progresso</strong>.</li>
<li><strong>Pessoas:</strong> negócio e desenvolvimento juntos, pessoas motivadas, conversa direta, equipes auto-organizadas.</li>
<li><strong>Qualidade:</strong> excelência técnica, <strong>simplicidade</strong> (maximizar o trabalho <em>não</em> feito), ritmo sustentável.</li>
<li><strong>Reflexão:</strong> a equipe reflete periodicamente e ajusta seu comportamento.</li>
</ol>` },
      { id: "ai-iterativo", titulo: "Iterativo × incremental ★",
        html: `<ul>
<li><strong>Iteração</strong> = melhorar algo que já existe com base em feedback.</li>
<li><strong>Incremento</strong> = adicionar uma capacidade nova.</li>
<li>Uma mesma versão pode ter os dois.</li>
</ul>` },
      { id: "ai-scrum-pilares", titulo: "Scrum: pilares e valores ★★",
        html: `<ul>
<li><strong>Empirismo, com 3 pilares: Transparência, Inspeção e Adaptação.</strong> Não confunda com os valores nem com os papéis.
<ul><li>Ex.: o quadro mostra uma tarefa como "pronta", mas ela depende de um acesso pendente. O certo é <strong>corrigir o status, explicitar a pendência, discutir o impacto e reorganizar o trabalho</strong>.</li></ul></li>
<li><strong>5 valores: Compromisso, Foco, Abertura, Respeito e Coragem.</strong>
<ul><li>Ex.: sob pressão para demonstrar algo com defeito, o certo é <strong>mostrar só o que foi verificado, declarar a limitação e investigar em equipe</strong>. Nunca esconder o defeito nem expor um culpado.</li></ul></li>
<li><strong>Pilar comprometido:</strong> se o time faz a retrospectiva mas nunca aplica melhorias, o problema é <strong>Adaptação</strong>. Se o backlog está desatualizado e cada um usa uma versão diferente, o problema é <strong>Transparência</strong>.</li>
</ul>` },
      { id: "ai-scrum-papeis", titulo: "Scrum Team: 3 responsabilidades",
        html: `<ul>
<li><strong>Product Owner:</strong> <strong>maximiza o valor</strong> do produto e <strong>gerencia o Product Backlog</strong>, ordenando os itens e comunicando a Meta do Produto. Pode delegar tarefas, mas continua responsável.</li>
<li><strong>Scrum Master:</strong> garante que o Scrum seja entendido, cuida da <strong>eficácia do time</strong>, remove impedimentos e é um líder-servidor.</li>
<li><strong>Developers:</strong> constroem o <strong>Incremento</strong> e decidem <strong>como</strong> fazer. São <strong>autogerenciados e multidisciplinares</strong> e dividem a responsabilidade pela qualidade (não é só do testador nem do SM).</li>
<li><strong>Não existe hierarquia no Scrum Team.</strong> Se um gerente manda o PO distribuir tarefas e o SM aprovar o trabalho de cada um, isso é autoridade inadequada.</li>
</ul>` },
      { id: "ai-scrum-eventos", titulo: "Eventos e time-boxes",
        html: `<p>Time-boxes para uma Sprint de 1 mês: Planning <strong>até 8 h</strong>, Daily <strong>15 min</strong>, Review <strong>até 4 h</strong>, Retrospectiva <strong>até 3 h</strong>.</p>
<ul>
<li><strong>Sprint:</strong> duração fixa de <strong>1 mês ou menos</strong> e contém todos os outros eventos.</li>
<li><strong>Sprint Planning:</strong> define o porquê (Meta da Sprint), o quê e o como.</li>
<li><strong>Daily Scrum: 15 min</strong>, para os Developers inspecionarem o progresso rumo à <strong>Meta da Sprint</strong> e adaptarem o plano. Não é relatório de status para o chefe.</li>
<li><strong>Sprint Review:</strong> inspeciona o <strong>Incremento</strong> com os stakeholders e adapta o Product Backlog.</li>
<li><strong>Sprint Retrospective:</strong> inspeciona <strong>como o time trabalhou</strong> (pessoas, processos, ferramentas) e planeja melhorias.</li>
</ul>` },
      { id: "ai-scrum-artefatos", titulo: "Artefatos, compromissos e DoD",
        html: `<ul>
<li>Product Backlog → <strong>Meta do Produto</strong></li>
<li>Sprint Backlog → <strong>Meta da Sprint</strong></li>
<li>Incremento → <strong>Definição de Pronto (DoD)</strong></li>
</ul>
<p><strong>DoD × critério de aceitação:</strong> a DoD vale para <strong>todos</strong> os itens (padrão de qualidade). O critério de aceitação é <strong>específico de um item</strong>. <strong>Trabalho incompleto não é apresentado como pronto</strong> e volta para o Product Backlog.</p>
<p><strong>Durante a Sprint:</strong> o Sprint Backlog pode ser ajustado, mas a <strong>Meta da Sprint não muda</strong> e a qualidade não diminui. Se um item der mais trabalho que o previsto, <strong>renegocie o escopo com o PO e atualize o Sprint Backlog</strong>. Nunca reduza a qualidade.</p>` },
      { id: "ai-metricas", titulo: "Planejamento e métricas (slides 101 a 150)",
        html: `<ul>
<li><strong>WIP (Work in Progress):</strong> quantidade de itens em andamento. Limitar o WIP reduz espera e troca de contexto.</li>
<li><strong>Throughput:</strong> nº de itens <strong>concluídos</strong> por período.</li>
<li><strong>Burnup:</strong> uma linha do trabalho concluído subindo em direção à linha do escopo total.</li>
<li><strong>Estimativa relativa / Planning Poker:</strong> compara esforço (pontos, Fibonacci). Uma divergência grande indica entendimentos diferentes do problema, então o time conversa e reestima.</li>
<li><strong>MoSCoW:</strong> <strong>M</strong>ust (essencial), <strong>S</strong>hould (importante), <strong>C</strong>ould (desejável), <strong>W</strong>on't (agora não).</li>
<li><strong>Velocidade:</strong> pontos por sprint. Serve para previsão <strong>do próprio time</strong>, não para comparar times nem como meta (isso gera incentivos ruins).</li>
<li><strong>Métricas de resultado &gt; métricas de atividade:</strong> meça se o problema do usuário diminuiu, não horas ocupadas.</li>
<li><strong>Spike / investigação delimitada:</strong> uma pergunta clara, com tempo limitado, para aprender antes de decidir.</li>
</ul>` }
    ]
  },

  // ---------------- 03 · USABILIDADE ----------------
  {
    id: "ai-usab", num: "03", titulo: "Padrões de Usabilidade e Desenvolvimento de Interfaces",
    secoes: [
      { id: "ai-iso", titulo: "ISO 9241-11 e Nielsen ★",
        html: `<ul>
<li><strong>ISO 9241-11:</strong> usabilidade = <strong>eficácia, eficiência e satisfação</strong> num contexto de uso.
<ul><li><strong>Eficácia</strong> = precisão e completude (atingiu o objetivo certo?).</li>
<li><strong>Eficiência</strong> = resultado × recursos/tempo gastos.</li>
<li><strong>Satisfação</strong> = o quanto a experiência é agradável.</li></ul></li>
<li><strong>Nielsen (1993):</strong> <strong>aprendizagem</strong> (o novato faz rápido no 1º contato), <strong>memorabilidade</strong> (quem volta depois de meses consegue usar sem reaprender), eficiência, poucos erros e satisfação.</li>
</ul>` },
      { id: "ai-heuristicas", titulo: "Heurísticas e avaliação heurística",
        html: `<p><strong>10 heurísticas de Nielsen</strong> (as que mais caem):</p>
<ul>
<li><strong>Visibilidade do status:</strong> barra de progresso, perfil ativo.</li>
<li><strong>Compatibilidade com o mundo real:</strong> ícone de lixeira, engrenagem.</li>
<li><strong>Controle e liberdade:</strong> desfazer/refazer, "saídas de emergência".</li>
<li>Consistência e padrões; <strong>prevenção de erros</strong>; <strong>reconhecimento em vez de memorização</strong>; flexibilidade; estética minimalista; ajudar a reconhecer e corrigir erros; ajuda e documentação.</li>
</ul>
<p><strong>Avaliação heurística (Nielsen &amp; Molich): especialistas</strong> inspecionam a interface usando heurísticas.</p>
<ul>
<li><strong>Fases:</strong> Planejamento → Execução (inspeção <strong>individual e independente</strong>) → Revisão (consolidar e priorizar).</li>
<li><strong>Prós:</strong> rápida e barata, não precisa recrutar usuários.</li>
<li><strong>Contras:</strong> exige especialistas e pode <strong>deixar passar problemas que só aparecem com usuários reais</strong>.</li>
</ul>` },
      { id: "ai-norman", titulo: "Norman, UI × UX e IxD",
        html: `<ul>
<li><strong>Norman (<em>The Design of Everyday Things</em>):</strong>
<ul><li><strong>Mapeamento:</strong> relação controle → efeito (volante → rodas; botões das lâmpadas na mesma disposição dos cômodos).</li>
<li><strong>Restrições:</strong> limitam ações erradas. <strong>Física:</strong> USB que não entra invertido. <strong>Lógica:</strong> desabilitar uma opção que não se aplica. <strong>Cultural: vermelho = erro/alerta</strong>.</li></ul></li>
<li><strong>UI × UX:</strong> UI = o meio, o arranjo visual e funcional. UX = a percepção holística e as emoções <strong>antes, durante e depois</strong> do uso.</li>
<li><strong>IxD (Sharp, Rogers, Preece):</strong> projetar produtos interativos que melhorem como as pessoas se comunicam e interagem.</li>
</ul>` },
      { id: "ai-cores", titulo: "Cores e hierarquia visual",
        html: `<ul>
<li>O usuário forma uma opinião sobre um app em <strong>até 90 s</strong>, e a maior parte desse julgamento vem das <strong>cores</strong>.</li>
<li><strong>Verde</strong> = sucesso, confirmação, ganho. <strong>Azul</strong> = confiança (bancos). <strong>Vermelho</strong> = erro/alerta.</li>
<li><strong>Regra 60-30-10:</strong> <strong>60%</strong> fundos e estrutura; <strong>30%</strong> cards, painéis laterais, navbars e blocos secundários; <strong>10%</strong> CTAs, links e destaques.</li>
<li><strong>B2C</strong> usa cores mais vibrantes. <strong>B2B/ERP</strong> usa <strong>neutros e cinzas</strong> (ergonomia para quem passa 8 h por dia no sistema).</li>
<li><strong>Design tokens / variáveis CSS:</strong> mudanças globais imediatas e suporte a <strong>Light/Dark Mode</strong>.</li>
<li><strong>"Pecado capital": mais de 5 cores principais</strong> na mesma tela.</li>
</ul>` },
      { id: "ai-acess", titulo: "Acessibilidade",
        html: `<ul>
<li><strong>WCAG AA:</strong> contraste <strong>4,5:1 (texto normal)</strong> e <strong>3:1 (texto grande)</strong>.</li>
<li><strong>Daltonismo</strong> atinge ~8% dos homens (vermelho/verde). <strong>Nunca comunique um estado só pela cor</strong>: use também ícones, texto e texturas.</li>
<li><strong>Dark Mode:</strong> economiza energia em telas <strong>OLED/AMOLED</strong>. Não basta inverter preto e branco: use <strong>cinzas escuros profundos</strong> e uma paleta própria.</li>
</ul>` },
      { id: "ai-telas", titulo: "Padrões de telas, estética e psicologia",
        html: `<ul>
<li><strong>Splash screen: até 3 s</strong>, leve.</li>
<li><strong>Onboarding: 3 benefícios por tela</strong> e sempre um botão <strong>"Pular"</strong>.</li>
<li><strong>Feed:</strong> títulos claros e resumos objetivos.</li>
<li><strong>Checkout: compra como visitante (guest)</strong>, preenchimento automático, menos etapas.</li>
<li><strong>Skeuomorfismo</strong> (texturas reais) → <strong>Flat Design</strong> (2007 a 2013, retângulos planos) → semi-realismo / <strong>Liquid Glass</strong> (gradiente, refração, profundidade, sem perder a clareza).</li>
<li><strong>Generalização comportamental (Skinner):</strong> o usuário entende que "retângulo destacado = botão" em qualquer estilo visual.</li>
<li><strong>Habituação visual (Thompson &amp; Spencer, 1966):</strong> estímulos repetidos perdem a atenção.</li>
<li><strong>Métricas novas:</strong> satisfação estética e engajamento emocional, medidos com <strong>eye-tracking</strong> e pesquisas longitudinais.</li>
</ul>` },
      { id: "ai-estilos-interacao", titulo: "Estilos de interação",
        html: `<ul>
<li><strong>WIMP</strong> = <strong>W</strong>indows, <strong>I</strong>cons, <strong>M</strong>enus, <strong>P</strong>ointing device. Os <strong>menus</strong> apresentam opções planas, em cascata ou contextuais.</li>
<li><strong>Ícones</strong> são mais fáceis de memorizar que comandos de CLI e funcionam melhor com <strong>rótulo de texto</strong>. Técnica participativa: <strong>Icon Design Game</strong>.</li>
<li><strong>Cognição enativa (Varela, Thompson, Rosch):</strong> visão <strong>tradicional</strong> = a mente manipula representações simbólicas estáticas; visão <strong>enativa</strong> = a cognição surge do acoplamento <strong>ação + percepção</strong>; o usuário aprende <strong>fazendo</strong>.</li>
<li><strong>Visualização de dados (Card et al., 1999):</strong> permite ver <strong>padrões, tendências e anomalias</strong>.</li>
<li><strong>Multimodal / gestos em AR:</strong> é difícil fazer tarefas de precisão; exige treino e um ambiente controlado.</li>
</ul>` },
      { id: "ai-affordance", titulo: "Affordances, semiótica e emoção ★",
        html: `<ul>
<li><strong>Affordance:</strong> <strong>Gibson:</strong> propriedade física <strong>real</strong> do ambiente, independente da percepção. <strong>Norman: affordance percebida</strong>, ou seja, as pistas visuais que comunicam como interagir.</li>
<li><strong>Peirce (signo triádico): Representâmen</strong> (a imagem do disquete) → <strong>Objeto</strong> (o conceito de salvar) → <strong>Interpretante</strong> (o usuário entender que clicar ali salva).</li>
<li><strong>Andersen (1997), semiótica de máquinas:</strong> níveis <strong>físico, funcional e semiótico</strong>. No nível semiótico, a máquina produz e interpreta sinais (ex.: a ferramenta "pincel").</li>
<li><strong>Computação afetiva:</strong> mensagens como "ERRO FATAL 0x80004005" (vagas, que culpam o usuário, apagam os dados) geram alta frustração. Correção: <strong>preservar os dados</strong>, explicar em linguagem clara e oferecer um caminho para resolver.</li>
<li><strong>Confiança:</strong> segurança/criptografia, transparência, usabilidade, feedback imediato e visual profissional.</li>
</ul>` },
      { id: "ai-guidelines", titulo: "Guidelines e checklist",
        html: `<ul>
<li><strong>Carga cognitiva:</strong> <strong>chunks</strong> (regra dos ~7 itens), listas e caixas de seleção em vez de digitação livre, <strong>desfazer (undo)</strong>.</li>
<li><strong>Ciclo de vida da experiência:</strong> Instalação → Primeiro uso/customização → Uso regular → Gerenciamento/manutenção → Desinstalar/atualizar.</li>
<li><strong>Janelas:</strong> web com mínimo de <strong>800×600</strong> e layout redimensionável a partir de <strong>1024×768</strong>. <strong>Janela de propriedades</strong> = centralizada no topo da janela dona. <strong>Janela contextual</strong> = perto do objeto que a abriu.</li>
<li><strong>Padronize:</strong> textos, controles, comandos (menus, barras, botões) e janelas de mensagem (aviso, erro, confirmação).</li>
<li><strong>ISOs das guidelines:</strong> <strong>ISO 9241</strong> (ergonomia de software), <strong>ISO 13407</strong> (projeto centrado no usuário), <strong>ISO 14915</strong> (interfaces multimídia).</li>
<li><strong>Objetivos das guidelines:</strong> falar a língua do usuário (conhecer as personas), reduzir a carga cognitiva e <strong>projetar para evitar o erro</strong>.</li>
</ul>` },
      { id: "ai-dcu", titulo: "Design Centrado no Usuário ★ (aula 11)",
        html: `<ul>
<li><strong>3 bases:</strong> foco no usuário e nas tarefas <strong>desde o início</strong>, medidas empíricas (observar, registrar, analisar) e <strong>design iterativo</strong>.</li>
<li>"<strong><em>Design with the user, rather than for the user</em></strong>" (Kuhn &amp; Winograd, 1996).</li>
<li><strong>Design iterativo:</strong> achou um erro no teste? Identifique a fonte, documente, corrija e <strong>repita o teste</strong>.</li>
<li><strong>ISO 13407, 4 atividades:</strong> coletar requisitos → especificar requisitos → apresentar o design (wireframe/mockup) → avaliar e validar.</li>
<li><strong>Usuários (Eason, 1987):</strong> <strong>primário</strong> usa direto e com frequência; <strong>secundário</strong> usa de vez em quando ou por meio de outra pessoa; <strong>terciário</strong> é afetado pelo sistema ou influencia a compra.</li>
<li><strong>Stakeholders:</strong> quem usa, quem gerencia os usuários, quem recebe as saídas do sistema, quem decide a compra, e também os concorrentes.</li>
<li><strong>Necessidades:</strong> os usuários raramente sabem o que é possível. Olhe as <strong>tarefas existentes</strong> e as <strong>tarefas previstas</strong>.</li>
<li><strong>Metas de usabilidade:</strong> segurança, utilidade, efetividade e eficiência.</li>
<li><strong>História de usuário (formato da professora):</strong> Eu como / Preciso / Quando / Para / Como.</li>
</ul>` },
      { id: "ai-estilos-interativos", titulo: "Estilos Interativos ★ (aula 12)",
        html: `<ul>
<li><strong>IxD</strong> (como o usuário interage), <strong>UX</strong> (a jornada inteira, até depois do uso) e <strong>UI</strong> (aparência e disposição).</li>
<li><strong>Skeuomorfismo:</strong> imita objetos reais (bloco de papel, botões de aparelho de som). Facilita a transição de novos usuários.</li>
<li><strong>Neumorfismo:</strong> evolução do skeuomorfismo. Mistura realismo com minimalismo usando <strong>sombras e luzes sutis</strong>. Cuidado com a acessibilidade.</li>
<li><strong>Material Design (Google, 2014):</strong> profundidade e sombra em camadas, animações suaves, cores vibrantes, tipografia clara.</li>
<li><strong>Flat Design:</strong> surgiu como <strong>reação ao skeuomorfismo</strong>. Sem sombras, gradientes ou texturas, com cores sólidas e foco em funcionalidade.</li>
<li><strong>Liquid Glass (Apple):</strong> translucidez e refração.</li>
<li><strong>Manipulação direta:</strong> arrastar e soltar. <strong>Interfaces conversacionais:</strong> chatbots e assistentes de voz. <strong>AR/VR:</strong> experiências imersivas. <strong>Design responsivo:</strong> a interface se adapta a qualquer tela.</li>
</ul>` },
      { id: "ai-css", titulo: "CSS e Linguagem de Estilo (aula 13)",
        html: `<ul>
<li><strong>HTML = estrutura. CSS = aparência. JS = interatividade.</strong></li>
<li><strong>Para que serve o CSS:</strong> separar conteúdo de estilo, reutilizar estilos, responsividade, flexibilidade e controle.</li>
<li><strong>CSS3 trouxe:</strong> animações e transições (sem JS), <strong>Flexbox e Grid</strong>, <strong>Media Queries</strong>.</li>
<li>Seletores: <code>button:hover</code> (mouse em cima). Eventos JS: <code>addEventListener('click' | 'input' | 'touchstart', ...)</code>.</li>
</ul>` },
      { id: "ai-responsivo", titulo: "Responsividade ★★ (aula 14)",
        html: `<p>É a capacidade de adaptar o conteúdo ao tamanho da tela. São 6 recursos:</p>
<ol>
<li><strong>Media Queries:</strong> <code>@media (min-width: 600px) {...}</code> vale para telas <strong>a partir de</strong> 600px; <code>max-width</code> vale para telas <strong>até</strong> aquele valor. <code>@media print {...}</code> aplica estilos só na impressão. <code>margin: 0 auto</code> centraliza horizontalmente.</li>
<li><strong>Flexbox:</strong> <code>display: flex; flex-wrap: wrap;</code> faz os itens quebrarem de linha. <code>flex: 1 1 100%</code> = <strong>flex-grow</strong>, <strong>flex-shrink</strong>, <strong>flex-basis</strong>. 100% = 1 por linha; <strong>48% = 2 por linha</strong> (tela ≥600px); <strong>30% = 3 por linha</strong> (tela ≥900px). <code>box-sizing: border-box</code> inclui o padding na largura.</li>
<li><strong>Grid Layout:</strong> <code>grid-template-columns: 1fr 1fr;</code> = 2 colunas iguais. <code>1fr 3fr 1fr</code> = 3 colunas, com a do <strong>meio 3× maior</strong>. <strong>fr</strong> = fração do espaço disponível. <code>repeat(3, 1fr)</code> = 3 colunas iguais. <code>gap</code> = espaço entre os itens.</li>
<li><strong>Imagens responsivas:</strong> <code>max-width: 90%; height: auto;</code></li>
<li><strong>Unidades relativas:</strong> <code>%</code>, <code>em</code>, <code>rem</code>, <code>vw</code> / <code>vh</code> em vez de pixels fixos.</li>
<li><strong>Viewport meta tag:</strong> <code>&lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;</code></li>
</ol>`,
        pegadinha: "Numa tela de 700px, só a media query de 600px está ativa (a de 900px não), então vale <code>48%</code>: 2 itens por linha." },
      { id: "ai-bibliotecas", titulo: "Bibliotecas de estilo ★ (aula 15)",
        html: `<ul>
<li><strong>Características:</strong> facilidade de uso, <strong>modularidade</strong> (componentes reutilizáveis), customização, performance, <strong>suporte a temas</strong>, comunidade e ecossistema.</li>
<li><strong>Bootstrap:</strong> biblioteca front-end com <strong>componentes CSS e JS prontos</strong> (botões, formulários, modais). Classes: <code>container</code>, <code>text-center</code>, <code>btn btn-primary</code>.</li>
<li><strong>Material-UI (MUI):</strong> componentes <strong>React</strong> que implementam o <strong>Material Design</strong> do Google. Ex.: <code>&lt;Button variant="contained" color="primary"&gt;</code>.</li>
<li><strong>Tailwind CSS: classes utilitárias</strong> combinadas direto no HTML, em vez de componentes prontos. <code>mx-auto</code> = centraliza na horizontal; <code>p-4</code> = padding de 1rem (16px); <code>px-4</code> / <code>py-2</code> = padding horizontal / vertical; <code>text-2xl</code> = fonte de ~24px; <code>font-bold</code> = negrito (700); <code>bg-blue-500</code> = fundo azul médio; <code>rounded</code> = cantos arredondados.</li>
<li><strong>Styled-Components:</strong> CSS <strong>dentro do JavaScript</strong> (React), com escopo local, o que evita conflitos de estilo. Ex.: <code>const Button = styled.button&#96;...&#96;</code>. Também tem suporte a temas, assim como o <strong>Emotion</strong>.</li>
</ul>` }
    ]
  },

  // ---------------- 04 · MOBILE ----------------
  {
    id: "ai-mobile", num: "04", titulo: "Programação de Dispositivos Móveis (Flutter / Dart)",
    secoes: [
      { id: "ai-dart-poo", titulo: "POO em Dart ★",
        html: `<ul>
<li><strong>Herança:</strong> <code>extends</code> + <code>@override</code>.</li>
<li><strong>Polimorfismo (dynamic dispatch):</strong> em <code>Animal a = Cachorro('Rex'); a.emitirSom();</code> roda o método de <strong>Cachorro</strong>. Quem manda é o tipo <strong>real</strong> do objeto, não o tipo declarado. Isso <strong>não dá erro</strong> de compilação.</li>
<li><strong>Encapsulamento:</strong> Dart <strong>não tem</strong> <code>private</code> / <code>public</code>. Nome começando com <code>_</code> é privado <strong>ao arquivo (biblioteca)</strong>. <code>c.saldo</code> quando o atributo é <code>_saldo</code> dá <strong>erro de compilação</strong>. O certo é usar um getter (<code>c.getSaldo()</code>).</li>
</ul>` },
      { id: "ai-dart-construtores", titulo: "Construtores e null safety",
        html: `<ul>
<li><strong>Posicional:</strong> <code>Produto(this.nome, this.preco)</code>. A ordem importa.</li>
<li><strong>Nomeado <code>{}</code>:</strong> <code>Produto(nome: 'Mouse', preco: 50)</code>. Passar só os valores, sem os nomes, <strong>dá erro</strong>.</li>
<li><strong>Construtor nomeado:</strong> <code>Paciente.comIdadeMinima(this.nome) : idade = 18;</code></li>
<li><strong>Lista de inicializadores</strong> (depois do <code>:</code>) roda <strong>antes</strong> do corpo <code>{}</code>. Um <code>print</code> dentro do construtor aparece <strong>antes</strong> do <code>print</code> do <code>main</code> que vem depois.</li>
<li><strong>Redirecionamento:</strong> <code>: this(...)</code>, sem corpo próprio.</li>
<li><strong>Null safety:</strong> <code>String?</code> pode ser nulo. Um campo sem <code>?</code> precisa ser inicializado (pelo construtor, valor padrão ou <code>required</code>); se não for, dá erro <strong>de compilação</strong>.</li>
</ul>` },
      { id: "ai-widgets", titulo: "Widgets Flutter ★",
        html: `<ul>
<li><strong>MaterialApp:</strong> widget raiz (tema e rotas, com <code>home</code> ou <code>routes</code> / <code>initialRoute</code>). Sem <code>home</code> ou rotas, <strong>compila</strong>, mas mostra uma <strong>tela vermelha de erro em tempo de execução</strong>.</li>
<li><strong>Scaffold:</strong> estrutura de uma tela (<code>appBar</code>, <code>body</code>, <code>floatingActionButton</code>, <code>drawer</code>, <code>bottomNavigationBar</code>). Não define tema global nem controla a navegação.</li>
<li><strong>Stateless</strong> (não muda) × <strong>Stateful</strong> (muda com eventos, usando <code>setState()</code>). <code>createState()</code> retorna <strong><code>State&lt;NomeDoWidget&gt;</code></strong>. O <code>build()</code> fica na classe State.</li>
<li><strong>Row</strong> = eixo principal <strong>horizontal</strong>. <strong>Column</strong> = eixo principal <strong>vertical</strong>. O eixo perpendicular é o <em>cross axis</em>.</li>
<li><strong>mainAxisAlignment:</strong> <code>spaceBetween</code> = espaço só <strong>entre</strong> os itens; <code>spaceAround</code> = espaço ao redor de cada item, a borda fica com metade; <code>spaceEvenly</code> = espaço <strong>igual</strong> entre os itens e nas bordas.</li>
<li><strong>ElevatedButton:</strong> <code>onPressed: null</code> deixa o botão <strong>desabilitado</strong>. <code>child</code> = Text ou Icon.</li>
<li><strong>TextField + InputDecoration(labelText):</strong> o rótulo começa dentro do campo e <strong>flutua para cima</strong> no foco. Fica em cima enquanto houver texto ou foco e só volta se o campo ficar vazio e sem foco.</li>
</ul>` },
      { id: "ai-supabase-arq", titulo: "App Flutter + Supabase (\"Livraria\") ★★",
        html: `<p>Material da atividade Biblioteca: um app que lista livros e mostra o autor e a editora de cada um.</p>
<table><thead><tr><th>Camada</th><th>Função</th></tr></thead><tbody>
<tr><td>App Flutter</td><td>Telas e navegação</td></tr>
<tr><td><code>supabase_flutter</code> (pacote)</td><td>Comunicação com o Supabase</td></tr>
<tr><td>API REST do Supabase</td><td>Recebe as consultas e aplica a segurança (RLS)</td></tr>
<tr><td><strong>PostgreSQL</strong></td><td>Guarda as tabelas</td></tr>
</tbody></table>
<p><strong>Modelo de dados:</strong> tabelas <code>autor</code>, <code>editora</code> e <code>livro</code>.</p>
<ul>
<li><code>livro</code> tem as <strong>chaves estrangeiras</strong> <code>autor_id</code> e <code>editora_id</code>. A relação é <strong>1:N</strong> (um autor tem vários livros; uma editora tem vários livros).</li>
<li><code>generated always as identity</code> = id automático. <code>references autor(id)</code> = chave estrangeira.</li>
<li><code>on delete restrict</code> = <strong>impede apagar um autor ou editora que ainda tenha livros</strong>.</li>
<li><code>check (preco &gt;= 0)</code> = validação de valor.</li>
</ul>` },
      { id: "ai-rls", titulo: "RLS (Row Level Security) ★",
        html: `<ul>
<li>Com o RLS ativado e <strong>nenhuma política</strong>, a API <strong>não retorna nenhuma linha</strong>: a lista vem vazia, sem erro.</li>
<li>App sem login usa o papel <code>anon</code>, então é preciso uma <code>policy ... for select to anon using (true)</code>.</li>
<li><strong>Nunca use a chave <code>service_role</code> no app</strong>, porque ela ignora o RLS. No app vai só a <strong>anon key</strong> (ou publishable key).</li>
</ul>` },
      { id: "ai-flutter-cmd", titulo: "Comandos, pastas e Model",
        html: `<ul>
<li><code>flutter create livraria_app</code></li>
<li><code>flutter pub add supabase_flutter</code> (adiciona a dependência no <strong>pubspec.yaml</strong>)</li>
<li><code>flutter pub get</code>, <code>flutter run</code>, <code>flutter devices</code>, <code>flutter doctor</code>, <code>flutter test</code></li>
<li><code>flutter create .</code> recria as pastas de plataforma sem sobrescrever o código.</li>
<li><strong>Organização de pastas em <code>lib/</code>:</strong> <code>config/</code> (URL e chave), <code>models/</code>, <code>services/</code>, <code>screens/</code>, <code>widgets/</code>.</li>
<li><strong>Model com <code>factory fromMap</code>:</strong> converte o JSON em objeto Dart. Campos que aceitam nulo usam <code>?</code>. Preço: <code>(map['preco'] as num).toDouble()</code>. Getter <code>precoFormatado</code> → "R$ 39,90".</li>
</ul>` },
      { id: "ai-supabase-codigo", titulo: "Serviço e main.dart",
        html: `<p><strong>Serviço (consulta com JOIN automático):</strong></p>
<pre><code>final data = await _client.from('livro').select('*, autor(*), editora(*)').order('titulo');
return data.map(Livro.fromMap).toList();</code></pre>
<p><code>autor(*)</code> e <code>editora(*)</code> trazem os dados relacionados usando as chaves estrangeiras. O método é <code>async</code> e retorna <code>Future&lt;List&lt;Livro&gt;&gt;</code>.</p>
<p><strong>main.dart:</strong></p>
<pre><code>Future&lt;void&gt; main() async {
  WidgetsFlutterBinding.ensureInitialized();   // obrigatório antes de usar await no main
  await Supabase.initialize(url: ..., anonKey: ...);
  runApp(const LivrariaApp());
}</code></pre>
<p>O MaterialApp usa <code>ThemeData(colorScheme: ColorScheme.fromSeed(...), useMaterial3: true)</code> e <code>home: ListaLivrosScreen()</code>.</p>` },
      { id: "ai-telas-flutter", titulo: "Tela de lista, detalhes e permissões",
        html: `<ul>
<li><strong>Tela de lista (StatefulWidget):</strong> <code>initState()</code> dispara a consulta. <code>FutureBuilder</code> trata 4 estados: <strong>carregando</strong> (<code>ConnectionState.waiting</code> → <code>CircularProgressIndicator</code>), <strong>erro</strong> (<code>snapshot.hasError</code> → mensagem + botão "Tentar novamente"), <strong>vazio</strong> ("Nenhum livro cadastrado") e <strong>sucesso</strong> (lista).</li>
<li><code>RefreshIndicator</code> = puxar para baixo para recarregar.</li>
<li><code>Navigator.of(context).push(MaterialPageRoute(builder: (_) =&gt; DetalheLivroScreen(livro: livro)))</code> abre a tela de detalhes passando o objeto. <code>Hero</code> = animação da capa entre as telas.</li>
<li><strong>Widget reutilizável <code>CapaLivro</code> (Stateless):</strong> <code>Image.network(url, errorBuilder: ...)</code> mostra um ícone se a imagem falhar; <code>ClipRRect</code> arredonda os cantos.</li>
<li><strong>Permissão de internet:</strong> em <strong>release</strong> no Android, adicione <code>&lt;uses-permission android:name="android.permission.INTERNET"/&gt;</code> no <code>AndroidManifest.xml</code>. Em debug já vem liberada.</li>
</ul>` },
      { id: "ai-problemas", titulo: "Problemas comuns e próximos passos",
        html: `<table><thead><tr><th>Sintoma</th><th>Causa</th></tr></thead><tbody>
<tr><td>Lista vazia, sem erro</td><td>RLS sem política de select</td></tr>
<tr><td>Erro <strong>PGRST200</strong> ("Could not find a relationship")</td><td>Faltam as FKs</td></tr>
<tr><td>"Invalid API key"</td><td>URL ou chave errada</td></tr>
<tr><td><code>SocketException</code></td><td>Sem rede, ou sem permissão INTERNET no release</td></tr>
<tr><td>Erro em <code>widget_test.dart</code></td><td>Teste de exemplo do <code>flutter create</code> ainda existe; apague o arquivo</td></tr>
</tbody></table>
<ul>
<li><strong>Próximos passos citados no guia:</strong> busca com <code>.ilike('titulo', '%texto%')</code>; CRUD com insert, update e delete; Supabase Storage para as capas; Supabase Auth para login; Provider ou Riverpod para estado.</li>
<li><strong>"Exemplo Prompt" (28/10):</strong> o professor mostrou como pedir a uma IA um sistema <strong>PHP em MVC</strong> (sem framework) com CRUD completo (cadastrar, consultar, editar, excluir) a partir de um banco, com CSS e JS.</li>
</ul>` }
    ]
  },

  // ---------------- CHECKLIST ----------------
  {
    id: "ai-checklist", num: "", titulo: "Checklist da véspera",
    secoes: [
      { id: "ai-check-lista", titulo: "10 questões por matéria: revise isto",
        html: `<p><strong>Virtualização</strong></p>
<ul>
<li>☐ Tipo 1 × Tipo 2, VT-x/AMD-V, overcommit, SMT</li>
<li>☐ Container × VM e os comandos Docker (run, ps, images, exec, rm)</li>
<li>☐ IaaS/PaaS/SaaS, modelos de nuvem, responsabilidade compartilhada, preços e nível gratuito da AWS</li>
</ul>
<p><strong>Métodos Ágeis</strong></p>
<ul>
<li>☐ Crise do Software, CHAOS, requisito × restrição × premissa, história de usuário, fases do RUP</li>
<li>☐ Complicado × complexo, output × outcome, desperdício, Manifesto (4 valores e 12 princípios)</li>
<li>☐ 3 pilares e 5 valores do Scrum, papéis sem hierarquia, eventos e time-boxes, artefatos + compromissos, DoD</li>
<li>☐ WIP, throughput, burnup, MoSCoW, velocidade</li>
</ul>
<p><strong>Usabilidade</strong></p>
<ul>
<li>☐ ISO 9241-11, heurísticas de Nielsen, Norman (mapeamento e restrições), affordance (Gibson × Norman), Peirce</li>
<li>☐ WCAG 4,5:1 / 3:1, regra 60-30-10, Dark Mode, splash ≤3 s, onboarding</li>
<li>☐ Design Centrado no Usuário (ISO 13407, usuários de Eason), estilos (Skeuo/Neumorfismo/Material/Flat)</li>
<li>☐ Media queries, Flexbox (<code>flex: grow shrink basis</code>), Grid (<code>fr</code>), Bootstrap × Tailwind × MUI × Styled-Components</li>
</ul>
<p><strong>Mobile</strong></p>
<ul>
<li>☐ Dart: polimorfismo, <code>_privado</code>, construtores nomeados e com <code>{}</code>, initializer list, null safety</li>
<li>☐ Flutter: MaterialApp, Scaffold, Stateful (<code>createState</code>), Row/Column e os alinhamentos</li>
<li>☐ Supabase: RLS/anon/service_role, FK e <code>on delete restrict</code>, <code>select('*, autor(*), editora(*)')</code>, <code>Supabase.initialize</code> + <code>ensureInitialized</code>, FutureBuilder, Navigator.push, permissão INTERNET</li>
</ul>
<p><strong>Como avaliar o simulado:</strong> 32 ou mais acertos = ótimo · 24 a 31 = bom, revise os erros · menos de 24 = volte ao resumo nas matérias em que mais errou.</p>
<p>Boa prova! 🍀</p>` }
    ]
  }
]);
