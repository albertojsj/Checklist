# Sistema de Checklist

Sistema completo de gerenciamento de checklists com autenticação e diferentes níveis de acesso (Operador, Supervisor, Admin).

## 🚀 Tecnologias

**Frontend:**
- React 18 + Vite
- React Router
- Tailwind CSS + Radix UI
- Context API para autenticação
- Exportação para PDF (jsPDF) e Excel (xlsx)

**Backend:**
- Flask (Python)
- Gunicorn (servidor de produção)

## 📦 Instalação Local

### Pré-requisitos
- Node.js 16+
- Python 3.11+
- npm ou yarn

### Passos

1. Clone o repositório:
```bash
git clone <seu-repositorio>
cd Check\ list
```

2. Instale as dependências Python:
```bash
pip install -r requirements.txt
```

3. Execute a aplicação:
```bash
python run.py
```

A aplicação estará disponível em `http://localhost:5000`

## 🌐 Deploy no Render

### Método 1: Usando o Dashboard do Render

1. Faça push do código para o GitHub
2. Acesse [Render Dashboard](https://dashboard.render.com/)
3. Clique em "New +" → "Web Service"
4. Conecte seu repositório do GitHub
5. Configure:
   - **Name**: checklist-app (ou qualquer nome)
   - **Runtime**: Python 3
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python run.py`
   - **Instance Type**: Free (ou conforme necessário)
6. Clique em "Create Web Service"

### Método 2: Usando render.yaml (Blueprint)

1. Faça push do código (já contém `render.yaml`)
2. No Render Dashboard, vá em "Blueprints"
3. Clique em "New Blueprint Instance"
4. Conecte seu repositório
5. O Render detectará automaticamente o `render.yaml`
6. Clique em "Apply"

## 📁 Estrutura do Projeto

```
Check list/
├── src/                    # Código fonte React
│   ├── components/         # Componentes React
│   ├── pages/             # Páginas da aplicação
│   ├── context/           # Context API (Auth)
│   └── utils/             # Utilitários
├── dist/                   # Build do frontend (gerado)
├── app.py                 # Aplicação Flask
├── run.py                 # Script de inicialização
├── requirements.txt       # Dependências Python
├── package.json           # Dependências Node
├── vite.config.js         # Configuração Vite
├── render.yaml            # Configuração Render
└── Procfile              # Configuração alternativa

```

## 🔑 Funcionalidades

- ✅ Sistema de autenticação com roles (Operador, Supervisor, Admin)
- ✅ Dashboard diferenciado por perfil
- ✅ Criação e edição de checklists
- ✅ Histórico de checklists
- ✅ Validações pendentes (Supervisor/Admin)
- ✅ Gerenciamento de setores e máquinas (Admin)
- ✅ Exportação de relatórios (PDF e Excel)

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento (frontend apenas)
npm run dev

# Build do frontend
npm run build

# Executar aplicação completa
python run.py
```

## 📝 Notas Importantes

- O build do frontend já está incluído na pasta `dist/`
- Se preferir buildar no Render, adicione `npm install && npm run build &&` antes de `pip install` no Build Command
- A aplicação usa storage local no navegador para armazenar dados
- Para produção, considere adicionar um banco de dados

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## 📄 Licença

Este projeto está sob a licença MIT.
