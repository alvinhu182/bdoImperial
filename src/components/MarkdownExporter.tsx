import React, { useState } from 'react';
import { Clipboard, Check, Sparkles, FileText } from 'lucide-react';

export default function MarkdownExporter() {
  const [copied, setCopied] = useState(false);

  const markdownContent = `# GUIA DEFINITIVO DE CULINÁRIA IMPERIAL - BLACK DESERT ONLINE (SA)

Este guia prático e completo foi estruturado de acordo com o meta atualizado do servidor América do Sul do Black Desert Online. Use para planejar seus nós de trabalhadores, calcular insumos e extrair o lucro máximo das suas Caixas Imperiais diárias.

---

## 💡 REGRAS UNIVERSAIS DE CULINÁRIA E SUBSTITUIÇÕES (BDO)
- **Substituição de Qualidade (Verde):** 1x Ingrediente de Alta Qualidade (verde) equivale a **2x Ingredientes Normais (brancos)** nas receitas.
- **Substituição de Qualidade (Azul):** 1x Ingrediente Especial (azul) equivale a **5x Ingredientes Normais (brancos)** nas receitas.
- **Diferença de Carnes:** Carne de Ave (Frango, Kuku) **NÃO SUBSTITUI** carnes de mamíferos (Ovelha, Porco, Lobo, Boi, Veado). Cuidado!
- **Produção Média:** Em níveis altos de Culinária, cada preparo base rende em média **2.5 pratos normais** e tem uma chance pequena de gerar o prato de qualidade superior (azul), que serve como substituto no empacotamento.

---

## 📦 GUIA DE CAIXAS IMPERIAIS (DO APRENDIZ AO GURU)

### 1. [Nível Aprendiz] - Caixa de Culinária de Aprendiz (Vinagre)
*A porta de entrada ideal. Preparar Vinagre em massa rende subprodutos brutais (como Delícia de Bruxa) para serem trocados por Contribuição, Leite ou Prata.*

#### Receita Principal: Vinagre
| Ingrediente | Qtd | Tipo / Substitutos Comuns |
| :--- | :--- | :--- |
| Grãos | 1 | Trigo, Cevada, Batata, Batata-Doce ou Milho |
| Frutas | 1 | Maçã, Uva, Morango ou Cereja |
| Açúcar | 1 | Comprado no NPC Vendedor de Culinária |
| Agente de Fermentação | 1 | Comprado no NPC Vendedor de Culinária |

#### Guia de Coleta e Nós (Onde Conseguir)
- **Grãos:** Nós de produção ativos com trabalhadores em Velia (Fazenda Bartali, Costa de Loggia, Fazenda Finto) ou Heidel (Ruínas da Fazenda Alejandro).
- **Frutas:** Compre diretamente da Milão Belucci em Calpheon por 500 moedas cada (melhor custo-benefício) ou no Nó de Uvas em Olvia.
- **Itens de NPC:** NPC Vendedor de Culinária de qualquer cidade das capitais por 20 prata.

---

### 2. [Nível Proficiente] - Caixa de Culinária de Proficiente (Carne de Ave Cozida no Vapor)
*Excelente uso para quem envia trabalhadores nos nós de Carne de Ave em Velia. Possui sinergia perfeita com o Vinagre feito na fase anterior.*

#### Receita Principal: Carne de Ave Cozida no Vapor
| Ingrediente | Qtd | Tipo / Substitutos Comuns |
| :--- | :--- | :--- |
| Carne de Ave | 5 | Frango, Kuku ou Flamingo |
| Água Mineral | 6 | Comprada no NPC Vendedor de Culinária |
| Vinagre | 2 | Prato secundário (veja como fazer abaixo) |
| Sal | 1 | Comprado no NPC Vendedor de Culinária |

#### Subreceitas Necessárias (Como fazer Vinagre)
- 1x Grãos (Trigo, Cevada, Batata, etc.)
- 1x Fruta (Uva, Morango, Maçã, etc.)
- 1x Açúcar
- 1x Agente de Fermentação

#### Guia de Coleta e Nós (Onde Conseguir)
- **Carne de Ave:** Envie trabalhadores ativos nos nós de Frango das fazendas Bartali e Finto em Velia.
- **Vinagre:** Preparado na cozinha combinando os recursos na proporção 1:1:1:1.
- **Sal / Água Mineral:** Comprados diretamente nos NPCs de Culinária.

---

### 3. [Nível Profissional] - Caixa de Culinária de Profissional (Chá de Leite)
*Comercialmente excelente e muito desejado. O único gargalo relevante aqui é o Leite, que exige coleta ativa nas fazendas do jogo.*

#### Receita Principal: Chá de Leite
| Ingrediente | Qtd | Tipo / Substitutos Comuns |
| :--- | :--- | :--- |
| Chá de Flor Perfumado | 2 | Feito previamente (veja subreceita abaixo) |
| Leite | 3 | Ordenha com Energia ou Cerca de Cultivo |
| Farinha de Trigo | 3 | Processamento (Moer grãos colhidos) |
| Mel de Abelha Silvestre | 3 | Nós de trabalhador em Heidel |

#### Subreceitas Necessárias (Como fazer Chá de Flor Perfumado)
- 4x Flores (Rosa, Tulipa ou Girassol)
- 3x Frutas (Maçã, Uva, etc.)
- 7x Água Purificada (Filtrar água do rio ou mercado)
- 2x Mel de Abelha Silvestre

#### Guia de Coleta e Nós (Onde Conseguir)
- **Leite:** Ordenhando vacas em Calpheon (Fazenda Falres) ou Mediah (Rancho Cauda de Pedra), ou trocando Delícia de Bruxa no NPC.
- **Flores:** Nós de produção em Calpheon ou comprando tulipas com o NPC Milão Belucci.
- **Mel de Abelha Silvestre:** Nós ativos na Fazenda Alejandro (Heidel).
- **Farinha:** Vá em Processamento (L) e clique em Moer qualquer grão (Trigo/Cevada/etc.).

---

### 4. [Nível Artesão] - Caixa de Culinária de Artesão (Bife de Carne)
*Consome muita energia coletando carnes animais, mas oferece retornos fantásticos. Substitutos de pimenta em cerca própria dão velocidade de replantio.*

#### Receita Principal: Bife de Carne
| Ingrediente | Qtd | Tipo / Substitutos Comuns |
| :--- | :--- | :--- |
| Carne de Mamífero | 8 | Carne de Porco, Ovelha, Lobo, Cabra ou Boi |
| Vinho Alcoólico | 2 | Comprado no NPC Vendedor de Culinária |
| Pimenta | 2 | Cultivada em cercas (jardins) |
| Sal | 2 | Comprado no NPC Vendedor de Culinária |

#### Guia de Coleta e Nós (Onde Conseguir)
- **Carne de Mamífero:** Coleta ativa com Faca de Esfolar em ovelhas na Colina de Lynch (Heidel) ou porcos na Fazenda Finto (Velia).
- **Pimenta:** Compre sementes normais/especiais no Mercado Mundial e plante em cercas de Contribuição.
- **Itens de NPC:** NPC de Culinária das capitais por valores baixos de pratas.

---

### 5. [Nível Mestre] - Caixa de Culinária de Mestre (Refeição de Calpheon)
*Campeã de XP de Culinária do jogo. Exige uma cadeira de estoque massiva para todas as suas 5 subreceitas, mas o retorno e o impulso no nível de vida são majestosos.*

#### Receita Principal: Refeição de Calpheon
| Ingrediente | Qtd | Tipo / Substitutos Comuns |
| :--- | :--- | :--- |
| Massa de Levedura de Leite | 1 | Subreceita |
| Queijo Gratinado | 1 | Subreceita |
| Peixe Frito | 1 | Subreceita |
| Salada de Fruta Fresca | 1 | Subreceita |
| Macarrão de Massa de Trigo | 1 | Subreceita |

#### Subreceitas Necessárias
- **Massa de Levedura de Leite:** 2x Farinha, 3x Leite, 2x Fermento, 1x Sal.
- **Queijo Gratinado:** 7x Queijo (Processar Leite por Secagem), 3x Massa de Levedura de Leite, 3x Vegetal (Abóbora/Repolho), 2x Molho Vermelho.
- **Molho Vermelho:** 1x Carne, 2x Água Mineral, 2x Açúcar, 1x Agente de Fermentação.
- **Peixe Frito:** 1x Peixe Fresco ou Seco, 4x Farinha, 2x Óleo de Fritura.
- **Salada de Fruta Fresca:** 4x Fruta, 2x Vinagre, 1x Açúcar, 1x Óleo de Cozinha.
- **Macarrão de Massa de Trigo:** 4x Farinha de Trigo, 2x Cebola (Cultivada), 1x Azeite de Oliva, 2x Molho Amargo.

#### Guia de Coleta e Nós (Onde Conseguir)
- **Peixe:** Envie trabalhadores para nós de pescaria ao norte de Velia (Ilhas Luivano, etc) – 1 peixe seco verde substitui peixe fresco na receita.
- **Leite & Queijo:** Essencial desidratar leite para virar Queijo de forma eficiente.
- **Cebola:** Deve ser plantada ativamente usando cercas de Jardim para suprimento adequado.

---

### 6. [Nível Guru] - Caixa de Culinária de Guru (Refeição de Balenos / Valencia)
*A coroa de ouro de Life Skills do Black Desert. Entrega o lucro máximo do sistema Imperial de cozinha diariamente.*

#### Receita Principal: Refeição de Balenos
| Ingrediente | Qtd | Tipo / Substitutos Comuns |
| :--- | :--- | :--- |
| Queijo Gratinado | 1 | Subreceita complexa |
| Carne Grelhada | 1 | Subreceita |
| Croquete de Carne | 1 | Subreceita (consome ovos de Velia) |
| Cerveja | 2 | Produção em massa clássica |
| Suco de Frutas | 1 | Subreceita simples |

#### Subreceitas de Balenos
- **Carne Grelhada:** 8x Carne de Mamífero, 2x Vinho Alcoólico, 2x Sal, 2x Pimenta.
- **Croquete de Carne:** 8x Carne de Mamífero, 2x Farinha, 2x Ovo (Gargalo de Velia!), 2x Queijo, 4x Óleo de Fritura.
- **Suco de Frutas:** 4x Fruta, 5x Água Mineral, 3x Açúcar, 1x Sal.

#### Guia de Coleta e Nós (Onde Conseguir)
- **Ovos:** Extremamente escassos. Devem ser colhidos 24 horas por dia através de trabalhadores nas fazendas Bartali e Finto em Velia.
- **Carne animal:** Passe algumas horas coletando carne de cabra ou ovelha usando buffs de velocidade de coleta para sustentar uma semana de entregas imperiais do Guru.
`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(markdownContent)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
      })
      .catch((err) => {
        console.error('Falha ao copiar:', err);
      });
  };

  return (
    <div id="markdown-exporter-section" className="bg-bento-card border border-white/5 rounded-2xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.4)] p-5 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-bento-gold shrink-0" />
          <div>
            <h3 className="text-md font-extrabold tracking-tight italic uppercase text-white">Exportador Oficial do Guia</h3>
            <p className="text-xs text-gray-400 mt-0.5 font-medium">Copie este guia com formatação impecável para postar no seu blog, Discord ou guias de guilda.</p>
          </div>
        </div>

        <button
          onClick={copyToClipboard}
          className={`flex items-center justify-center gap-1.5 px-4 py-2.5 rounded text-[11px] font-black uppercase tracking-wider transition-all shadow-md shrink-0 cursor-pointer ${
            copied 
              ? 'bg-[#10b981] text-white animate-pulse' 
              : 'bg-bento-gold text-black hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Copiado!
            </>
          ) : (
            <>
              <Clipboard className="h-4 w-4" />
              Copiar Guia em Markdown
            </>
          )}
        </button>
      </div>

      <div className="bg-black/40 p-4 rounded-xl border border-white/5 max-h-72 overflow-y-auto">
        <div className="flex justify-between items-center text-[10px] text-bento-gold font-mono font-bold tracking-wider uppercase mb-2">
          <span>Pré-visualização do código Markdown</span>
          <span className="text-gray-500">FORMATO CORRETO DE SEO</span>
        </div>
        <pre className="text-[11px] text-slate-400 font-mono select-all leading-relaxed whitespace-pre-wrap">
          {markdownContent}
        </pre>
      </div>

      <div className="text-[10px] text-gray-400 font-mono text-center">
        *A formatação segue tabelas do GitHub Markdown padrões compatíveis com WordPress, Discord, Notion e fóruns online.*
      </div>
    </div>
  );
}
