# 🍔🍕 Tom Burguer & Pizzaria — Cardápio Online

Site estático de cardápio com carrinho de pedidos, desenvolvido para ser hospedado no **GitHub Pages** gratuitamente.

---

## 📁 Estrutura do Projeto

```
tomburguer/
├── index.html              # Página principal
├── css/
│   └── style.css           # Todos os estilos
├── js/
│   ├── cardapio.js         # Dados do cardápio (produtos e preços)
│   └── app.js              # Lógica do site (carrinho, modal, carousel)
├── img/
│   ├── logo.png            # Logo circular da lanchonete
│   ├── hero-burger.jpg     # Foto do carousel — Hambúrguer
│   ├── hero-pizza-salgada.jpg  # Foto do carousel — Pizza Salgada
│   └── hero-pizza-doce.jpg     # Foto do carousel — Pizza Doce
└── README.md
```

---

## 🚀 Como publicar no GitHub Pages

### 1. Crie um repositório no GitHub
- Acesse [github.com](https://github.com) e faça login
- Clique em **New repository**
- Dê o nome: `tomburguer` (ou qualquer nome)
- Deixe como **Public**
- Clique em **Create repository**

### 2. Faça o upload dos arquivos
**Opção A — pelo site do GitHub (mais fácil):**
1. Dentro do repositório criado, clique em **uploading an existing file**
2. Arraste a pasta `tomburguer` inteira para a área de upload
3. Clique em **Commit changes**

**Opção B — pelo terminal (Git):**
```bash
cd tomburguer
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/tomburguer.git
git push -u origin main
```

### 3. Ative o GitHub Pages
1. No repositório, vá em **Settings → Pages**
2. Em **Source**, selecione: `Deploy from a branch`
3. Em **Branch**, selecione: `main` → pasta `/ (root)`
4. Clique em **Save**
5. Aguarde 1–2 minutos

### 4. Acesse o site
Seu site estará disponível em:
```
https://SEU_USUARIO.github.io/tomburguer/
```

---

## ✏️ Como atualizar o cardápio

Abra o arquivo `js/cardapio.js` e edite os produtos diretamente.

Cada item de lanche segue este formato:
```js
{ id: 'l1', tipo: 'HAMBÚRGUER', nome: 'Nº 1', preco: 12, desc: 'Ingredientes aqui' }
```

Cada pizza segue este formato:
```js
{ id: 'ps1', nome: 'Mussarela', sizes: ['B','P','M','G','GG'], precos: [25,35,47,60,70], preco: 47, desc: 'Ingredientes' }
```
> O campo `preco` nas pizzas é o preço padrão exibido no card ("a partir de").

Após editar, basta fazer o commit no GitHub que o site atualiza automaticamente.

---

## 🛠️ Funcionalidades

- ✅ Carrossel automático com 3 destaques e fotos reais
- ✅ Categorias: Lanches / Pizzas Salgadas / Pizzas Doces
- ✅ Cards com tipografia grande e legível (sem fotos de produtos)
- ✅ Modal de pizza com seleção de tamanho (B, P, M, G, GG) e quantidade
- ✅ Carrinho deslizante com controle de quantidade por item
- ✅ Badge de quantidade no ícone do carrinho
- ✅ Botão "Ver Carrinho" fixo no rodapé ao adicionar itens
- ✅ Toast de confirmação ao adicionar
- ✅ 100% responsivo — otimizado para celular
- ✅ Site estático — sem servidor, sem banco de dados

---

## 📞 Personalização rápida

| O que mudar | Onde |
|---|---|
| Nome/slogan do restaurante | `index.html` → `.logo-text` |
| Cores (vinho, dourado) | `css/style.css` → `:root` |
| Fotos do carrossel | Substitua os arquivos em `img/` |
| Produtos e preços | `js/cardapio.js` |
| Logo | Substitua `img/logo.png` |

---

Desenvolvido com ❤️ por **e-print Automação**
