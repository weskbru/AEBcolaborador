# 📦 AEB Colaboradores

### 👥 Gestão e Visualização de Colaboradores

Aplicação **frontend** desenvolvida para exibição e organização de colaboradores da **AEB**.
O projeto foi pensado para ser **simples de rodar localmente**, fácil de manter e aberto à colaboração.

---

## ✨ Features (Funcionalidades)

* 📋 **Listagem Inteligente:** Visualização de colaboradores com dados tipados.
* 🖼️ **Avatares Dinâmicos:** Suporte para foto via URL externa (`fotoUrl`).
* 🤖 **Fallback Automático:** Geração de avatar com iniciais (via *ui-avatars*) caso não haja foto.
* 🎨 **Interface Moderna:** Estilização com **Tailwind CSS**.
* 📱 **Responsivo:** Layout adaptável para diferentes telas.
* 🔄 **Ready-to-scale:** Estrutura preparada para consumir APIs reais futuramente.

---

## 🛠️ Stack Tecnológica

* ⚛️ **React** — Biblioteca para construção de interfaces.
* ⚡ **Vite** — Tooling de frontend rápido e leve.
* 🟦 **TypeScript** — Segurança e tipagem estática.
* 🍃 **Tailwind CSS** — Framework de estilização utilitária.
* 🟢 **Node.js** — Ambiente de execução.

---

## 👤 Estrutura de Avatares e imagens 

Atualmente os avatares são carregados via URL.

**🧩 A Lógica:**

```javascript
const avatarUrl =
  employee.fotoUrl ||
  `[https://ui-avatars.com/api/?name=$](https://ui-avatars.com/api/?name=$){encodeURIComponent(
    employee.nome
  )}&background=030A8C&color=F2E205&size=200&bold=true`;
```
> 💡 **Nota:** No futuro, as imagens poderão vir de um backend interno ou S3. A lógica foi isolada para facilitar essa substituição.

---

## ✅ Pré-requisitos

Antes de começar, certifique-se de ter instalado:

* **Node.js** (versão 18+)
* **npm** (gerenciador de pacotes padrão)

---

## 🚀 Como rodar o projeto

Siga o passo a passo abaixo para executar na sua máquina:

1.  **📥 Clone o repositório**
    ```bash
    git clone [https://github.com/seu-usuario/aeb-colaboradores.git](https://github.com/seu-usuario/aeb-colaboradores.git)
    ```

2.  **📂 Acesse a pasta**
    ```bash
    cd aeb-colaboradores
    ```

3.  **📦 Instale as dependências**
    ```bash
    npm install
    ```

4.  **▶️ Inicie o servidor**
    ```bash
    npm run dev
    ```

5.  **🌐 Acesse no navegador**
    Abra o link: [http://localhost:5173](http://localhost:5173)

---

## 🎨 Sobre o Tailwind CSS

Este projeto utiliza o Tailwind instalado localmente.

> ⚠️ **Atenção:** Se vir um aviso sobre `cdn.tailwindcss.com`, verifique se o seu arquivo `index.css` possui as diretivas corretas:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 🤝 Desenvolvimento e Contribuição

Contribuições são muito bem-vindas! Siga estas boas práticas:

* 🌿 Crie uma **branch** a partir da `main`.
* 💾 Faça **commits pequenos** e descritivos.
* 🛡️ Mantenha o padrão de **código e tipagem**.
* 🧪 **Teste localmente** antes de abrir o PR.

---

## 🏗️ Build para Produção

Para gerar a versão otimizada para deploy:

```bash
npm run build
```

### 🔍 Visualizar o build localmente

Para visualizar o build localmente antes de subir:
```bash
npm run preview
```

## 🗺️ Roadmap (Futuro)

O que planejamos implementar em breve:

- [ ] 🔌 Integração com API real / Backend
- [ ] 📤 Upload de fotos de perfil
- [ ] 🔐 Sistema de autenticação
- [ ] 🔍 Filtros avançados e barra de busca
- [ ] 📄 Paginação de resultados
- [ ] 🧪 Testes automatizados

---

## 🤝 Contribuindo

Contribuições são muito bem-vindas!
Passos básicos:

1. Faça um **fork** do projeto.
2. Crie uma **branch** (`feature/minha-feature`).
3. **Commit** suas alterações.
4. Abra um **Pull Request**.

---

## 📄 Licença

**MIT**

Projeto apenas para colaboradores devs.
Sinta-se livre para usar, modificar e contribuir ❤️



