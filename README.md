# Fluxo Augusta
**Hackathon FMU × Bovinu’S | Unidade Augusta | Jornada do almoço**

Quanto tempo decorre entre a entrada e o primeiro assento com o prato? O Fluxo Augusta permite testar como o apoio no grill e a indicação antecipada de mesa afetam a jornada completa. A meta experimental é chegar a 90% das jornadas completas em até 120 segundos no pico.

**[Vídeo da instalação e automação](midia/demonstracao.mp4) · [Apresentação de cinco slides](midia/apresentacao.pdf) · [Engenharia e protocolo de campo](docs/Engenharia_Fluxo_Augusta.pdf) · [Arquitetura editável](docs/Arquitetura.drawio)**

## Maquete de instalação e automação

![Maquete da instalação no evento de pesagem](midia/maquete.png)

Abra **maquete.html** após extrair o projeto. A animação começa automaticamente. A câmera por zona envia duas contagens sintéticas com intervalo de um minuto. Se ambas atingirem seis pessoas, o computador sinaliza o grill ao líder. Ao receber a pesagem, o sistema seleciona a menor mesa pronta que comporte o grupo, reserva a mesa e mostra o código na tela da balança. O marcador azul segue até o assento. A confirmação de chegada encerra a jornada simulada aos 116 segundos.

Teste grupos de duas, quatro e oito pessoas. A terceira opção aciona a solicitação de apoio porque nenhuma das três mesas de exemplo tem oito lugares. A opção de câmera indisponível, selecionada antes da primeira leitura, demonstra a continuidade da indicação pela pesagem. O desenho é esquemático. A filmagem mostra o protótipo executando essas regras com dados simulados. Uma instalação real requer validar a saída do PDV, o sinal autorizado da câmera e a atualização de mesas pela equipe.

## Testar o painel e a coleta

1. Baixe o projeto pelo botão Code → Download ZIP, extraia a pasta e abra **index.html** no navegador.
2. Veja a fila na churrasqueira e clique em **Registrar apoio ao grill**. A janela simulada avança cinco minutos. A fila do grill cai de oito para quatro pessoas e a da balança sobe de três para cinco.
3. Clique em **Indicar salão principal**. Confira o efeito no tempo porta–mesa. Use o filtro de rota para ver quem ainda ultrapassa os dois minutos.
4. Em **Cronometrar uma jornada**, escolha o percurso e registre as etapas até o cliente sentar. A coleta usa o relógio do dispositivo, salva no navegador e permite marcar perdas e exportar CSV. O botão de reinício afeta somente a simulação.

## Problema, solução e desenvolvimento

O briefing da unidade informa aproximadamente 618 clientes por dia útil. A comida a quilo, o grill opcional, a pesagem e os três salões produzem percursos diferentes. A proposta usa a equipe e as passagens existentes. O cliente escolhe livremente a refeição. O caixa e o tempo de consumo são posteriores ao primeiro assento.

Mapeamos as rotas da planta, definimos os marcos de observação, modelamos três janelas de almoço, desenvolvemos o painel e o formulário, conectamos o servidor local e ensaiamos o fluxo em navegador. O projeto contém código original e exemplos sintéticos. As capturas e o vídeo foram produzidos a partir do protótipo.

## Demonstração e resultado

| Janela ilustrativa | Fila no grill | Fila na balança | P90 porta–mesa | Dentro de 120 s |
|---|---:|---:|---:|---:|
| 12h15 | 8 | 3 | 168 s | 19/30 |
| 12h20 | 4 | 5 | 159 s | 15/30 |
| 12h25 | 3 | 3 | 136 s | 20/30 |

Cada janela utiliza 30 jornadas geradas por uma fórmula determinística presente em index.html. Os efeitos das ações são hipóteses programadas. O P90 corresponde à posição teto(0,90 × n) dos tempos ordenados. A taxa usa todos os percursos completos selecionados e inclui exatamente 120 segundos. Mesmo após a intervenção, o cenário final fica abaixo da meta de 90%. O piloto de campo determinará o efeito real.

![Situação inicial no grill](midia/painel-1.png)
![Atenção à balança após apoio ao grill](midia/painel-2.png)
![Comparação após indicação de salão](midia/painel-3.png)
![Registro das etapas de uma jornada](midia/coleta.png)

## Executar com banco de dados

Com Python 3.10 ou superior, execute na pasta do projeto:

```sh
python -m pip install -r requirements.txt
python -m uvicorn app:app --host 127.0.0.1 --port 8000
```

Abra http://127.0.0.1:8000 e use **Consolidar no servidor local** após terminar ou marcar a perda de uma jornada. A API valida sequência, status e cronologia e grava em SQLite. Reenvios idênticos preservam um registro. O mesmo identificador com conteúdo alterado retorna 409. O banco jornadas.sqlite3 é criado na primeira utilização. A variável FLUXO_DB permite escolher outro caminho. A documentação interativa fica em /docs. Operação local demonstrativa, com um dispositivo por coleta e servidor vinculado ao loopback.

## Distribuição e integração

| Frente | Implementado | Condição de piloto |
|---|---|---|
| Observação | Registro anônimo das rotas direta, grill e livre, perda e exportação | Confirmar marcos e seleção de amostra com a equipe |
| Dados | FastAPI + SQLite, consolidação manual e métricas das jornadas observadas | Provisionar acesso, backup e autenticação para uso em rede |
| Operação | Simulação de fila, apoio ao grill e indicação de salão | Medir disponibilidade real de mesas e registrar intervenções da liderança |
| Equipamentos | Contrato de integração descrito na engenharia | Homologar exportação de pesagens e disponibilidade do CFTV local |
| Avaliação | Capturas, vídeo, slides e ficha de coleta | Comparar três almoços por condição, registrar perdas, fila externa e tamanho da amostra |

As contagens de fila e as mesas do painel vêm dos cenários sintéticos. Os registros manuais têm indicadores próprios no servidor. A arquitetura em draw.io descreve a evolução prevista. A classificação de pratos e a medição do descarte ficam para experimentos posteriores.

## Referências

- Briefing do Hackathon FMU & Bovinu’S de 24/11/2026, planta da casa, foto da comanda e notas da organização.
- [Página oficial da unidade Augusta](https://bovinus.com.br/grill-beer-augusta/)
- [Estudo sobre filas e nível de serviço em restaurante universitário](https://periodicos.utfpr.edu.br/rts/article/view/19094)
