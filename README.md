# Fluxo Augusta

**Hackathon FMU × Bovinu’S | Almoço por quilo na Rua Augusta**

Uma dupla entra para almoçar. Enquanto uma pessoa escolhe as saladas, a outra passa pela churrasqueira. Depois de pesar o prato, as duas ainda precisam encontrar uma mesa limpa. Em qual desses momentos a equipe consegue economizar tempo para o cliente?

O Fluxo Augusta acompanha esse percurso. A maquete permite à liderança testar o que acontece quando a fila cresce. A coleta de campo permite à equipe cronometrar o mesmo percurso no restaurante. O projeto mantém o buffet por quilo, a distribuição dos salões e a forma de pagamento da unidade.

**[Abrir a maquete 3D](https://wellalvesb.github.io/Bovinus-FMU-Hak/) · [Assistir à demonstração de 49 segundos](midia/demonstracao.mp4) · [Ver a apresentação em cinco slides](midia/apresentacao.pdf)**

## Quais dores da Augusta estamos atendendo?

| Pergunta do restaurante | O que o protótipo entrega hoje |
|---|---|
| **Onde o cliente espera para se servir e ser atendido?** | É o foco principal. A maquete relaciona as filas do grill e da balança. Na coleta de campo, a equipe mede a espera e o tempo de atendimento por estação. No salão, mede também quanto tempo passa entre o assento e o primeiro atendimento do garçom. |
| **Por quanto tempo uma mesa fica suja?** | A equipe registra a saída do grupo e a conclusão da limpeza. O sistema calcula o intervalo e volta a oferecer a mesa para um grupo compatível. |
| **O que sobra e o que isso revela sobre a comida?** | Atendemos parte dessa dor. O registro de sobras mede quantos gramas voltam nos pratos por refeição servida. Descobrir qual alimento sobrou, o motivo e quais cubas tiveram pouca saída exige observação adicional. |
| **Qual é a composição do prato vendido por quilo?** | O protótipo importa o peso líquido registrado pela balança. Distinguir carne, arroz e salada continua como questão aberta do desafio. |

## Acompanhe um almoço, passo a passo

### 1. Entre com o cliente e acompanhe o relógio

Abra a maquete. O cliente acompanhado aparece em azul. Comece com o grupo de duas pessoas e a opção **Passa pelo grill** marcada. Observe o contador **Porta à mesa**. Ele começa na entrada e termina quando o grupo se senta pela primeira vez. Para fazer o teste a seguir, deixe o relógio parado e avance pelos botões.

![Vista inicial da maquete com o cliente na entrada, o buffet, o grill, a balança e os salões](midia/maquete.png)

### 2. Veja quando a churrasqueira precisa de apoio

Clique uma vez em **Adicionar 4 ao grill** e duas vezes em **Avançar 10 s**. Surge o aviso **Fila persistente no grill**. Na demonstração, o sistema espera duas leituras consecutivas com pelo menos seis pessoas antes de sugerir apoio. Assim, a liderança consegue distinguir uma chegada em grupo de uma fila que se mantém.

![Painel da liderança com o alerta de fila persistente e a opção de confirmar apoio](midia/painel-1.png)

### 3. Confira quem vai receber os pratos em seguida

Com o alerta na tela, clique em **Confirmar apoio ao grill** e em **Iniciar relógio**. A churrasqueira atende mais pessoas por intervalo. Acompanhe para onde elas vão: a próxima parada é a balança.

Para experimentar outra decisão, clique em **Reiniciar grupo**, repita o passo 2 e, antes de confirmar o apoio, clique em **Adicionar 4 à balança**. Com a pesagem congestionada, o painel bloqueia um novo apoio ao grill. A quantidade de pessoas em cada fila explica à liderança por que a recomendação mudou.

![Balança congestionada com a contagem das duas filas visível para a liderança](midia/painel-2.png)

### 4. Indique uma mesa limpa ainda na pesagem

Deixe o relógio avançar até **Aguardando limpeza**. Clique em **Confirmar mesa limpa**. Na simulação com duas pessoas, o destino é a mesa **P02**, no salão principal. Ao chegar ao assento, o cronômetro porta–mesa para. Começa então outra medição: quanto tempo o grupo espera pelo primeiro atendimento. A animação também representa a saída pelo caixa, depois do almoço.

![Grupo na etapa de assento com a mesa P02 indicada e o tempo porta–mesa registrado](midia/painel-3.png)

### 5. Registre o que aconteceu no salão de verdade

Abra **Operar salão**. Essa tela usa o relógio do dispositivo. Para experimentar o ciclo completo, confirme que uma mesa está limpa, informe o tamanho do grupo e clique em **Indicar e reservar mesa limpa**. Depois, registre **Confirmar assento**, **Primeiro atendimento**, **Grupo saiu** e **Concluir limpeza**. O histórico mostra tanto a espera pelo garçom quanto o tempo que a mesa levou para ficar pronta outra vez.

Na mesma tela, o operador pode importar pesagens e registrar sobras. Por exemplo, se o recipiente com restos pesar 1.200 g, a tara for 200 g e o período tiver 20 refeições, o resultado será **50 g de sobras por refeição**. Para esse indicador fazer sentido, a pesagem e a contagem de refeições precisam corresponder ao mesmo período. [Abrir a operação do salão](https://wellalvesb.github.io/Bovinus-FMU-Hak/salao.html)

![Ficha do salão com estados das mesas, importação de pesagens e registro de sobras](midia/coleta.png)

## Como seria a implantação na unidade?

1. **Medir um almoço como ele acontece hoje.** Um observador abre **Coleta de campo**, escolhe a rota e registra a entrada do cliente. No buffet, grill e balança, conforme o percurso, marca quando a pessoa chegou, começou e terminou. Isso separa o tempo na fila do tempo escolhendo a comida. Ao final, registra o primeiro assento ou a perda de observação. [Abrir a coleta de campo](https://wellalvesb.github.io/Bovinus-FMU-Hak/painel.html#collect)
2. **Testar a orientação na balança.** Para o piloto, a equipe combina quem confirma a limpeza e quem indica a mesa. Usa um dispositivo compartilhado para manter uma única lista de reservas. P02 e S04 são exemplos da demonstração. Antes do teste, a unidade precisa conferir a identificação, os lugares e a localização das mesas reais.
3. **Aproveitar a balança e a comanda existentes.** O primeiro teste consiste em obter uma exportação com identificador da pesagem, horário com fuso e peso líquido em gramas. O operador seleciona o arquivo. O sistema soma os pesos, conta as pesagens e reconhece registros repetidos. A indicação automática no instante da pesagem depende de verificar quais eventos o sistema da unidade disponibiliza e com que atraso. [Exemplo de arquivo CSV](docs/exemplos/pesagens.csv)
4. **Validar a câmera antes de usar IA na operação.** Hoje, as contagens da maquete são simuladas e os alertas seguem regras. A etapa proposta de visão computacional é contar pessoas na área de espera do grill. Para isso, a unidade precisa confirmar acesso e enquadramento da câmera e comparar as contagens com as de um observador durante o pico.
5. **Comparar os resultados.** O protocolo propõe três almoços de referência e três com intervenção, em horários e condições comparáveis. A equipe analisa as rotas com grill, sem grill e buffet livre, registra as observações perdidas e confere se a espera diminuiu ao longo da jornada inteira. [Protocolo do piloto](docs/Engenharia_Fluxo_Augusta.pdf) · [Ficha de observação](docs/Coleta_de_jornadas.csv)

## Conseguimos chegar a dois minutos?

A meta experimental é que **90% dos clientes observados no pico se sentem em até 120 segundos**, considerando as jornadas completas. No painel de referência, cada janela tem 30 jornadas geradas para a demonstração.

| Cenário ilustrativo | Pessoas no grill | Pessoas na balança | Jornadas em até 120 s | Tempo que inclui 90% das jornadas (P90) |
|---|---:|---:|---:|---:|
| Início | 8 | 3 | 19 de 30 | 168 s |
| Após apoio ao grill | 4 | 5 | 15 de 30 | 159 s |
| Após orientação de salão | 3 | 3 | 20 de 30 | 136 s |

Na segunda janela, a fila do grill caiu pela metade, mas menos pessoas chegaram à mesa em dois minutos. Na última, **20 de 30** conseguiram. A meta exigiria **27 de 30**. Esses números explicam por que acompanhamos as duas filas e o assento. O resultado da Augusta precisa ser medido no piloto.

## Como o protótipo foi construído

Partimos da planta, da foto da comanda e dos percursos apresentados pela Bovinu’S no briefing de 24/11/2026. Modelamos os eventos da jornada e ligamos cada um a uma ação observável: chegar à fila, receber apoio, pesar, sentar ou liberar a mesa. A maquete e o painel usam o mesmo estado da simulação. A coleta de campo tem registros próprios para que a equipe possa avaliar o restaurante com dados observados. O piloto usa os equipamentos disponíveis e preserva cozinha, compras, estoque e sistema de pagamento. [Arquitetura editável](docs/Arquitetura.drawio) · [Página da unidade Augusta](https://bovinus.com.br/grill-beer-augusta/)

### Como executar e guardar as coletas

A maquete pública abre pelo navegador. Para usá-la offline, extraia o projeto inteiro e abra **index.html**. Os registros do salão ficam no navegador do dispositivo que fez a coleta. O histórico das mesas e as jornadas permitem exportação em CSV.

Para consolidar jornadas em um banco **SQLite**, abra o CMD na pasta do projeto com Python 3.10 ou superior e execute:

```cmd
py -m pip install -r requirements.txt
py -m uvicorn app:app --host 127.0.0.1 --port 8000
```

Abra **http://127.0.0.1:8000**, entre em **Coleta de campo** e clique em **Consolidar no servidor local** depois de concluir uma jornada ou marcar uma perda. A API valida a ordem dos eventos e calcula os indicadores das jornadas observadas. O GitHub Pages hospeda a demonstração estática; a consolidação em banco é feita pelo servidor local.
