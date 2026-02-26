# 🚀 Guia de Deploy no Render

Este guia detalha como fazer o deploy do Sistema de Checklist no Render.

## 📋 Pré-requisitos

- Conta no [GitHub](https://github.com)
- Conta no [Render](https://render.com) (gratuita)
- Projeto baixado e descompactado

## 📦 Passo 1: Preparar o Repositório no GitHub

### 1.1 Criar novo repositório no GitHub

1. Acesse [github.com/new](https://github.com/new)
2. Nome do repositório: `checklist-app` (ou qualquer nome)
3. Deixe como **público** ou **privado**
4. **NÃO** adicione README, .gitignore ou licença (já temos)
5. Clique em "Create repository"

### 1.2 Fazer push do código

No terminal, dentro da pasta `Check list`:

```bash
# O repositório Git já foi inicializado
# Adicionar remote do GitHub (substitua YOUR-USERNAME e YOUR-REPO)
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git

# Fazer push
git push -u origin main
```

## 🌐 Passo 2: Deploy no Render

### Método A: Deploy Manual (Recomendado)

1. **Acesse o Render Dashboard**
   - Vá para [dashboard.render.com](https://dashboard.render.com)
   - Faça login com sua conta

2. **Criar novo Web Service**
   - Clique em "New +" no canto superior direito
   - Selecione "Web Service"

3. **Conectar Repositório**
   - Conecte sua conta do GitHub (se ainda não conectou)
   - Encontre e selecione seu repositório `checklist-app`
   - Clique em "Connect"

4. **Configurar o Service**
   - **Name**: `checklist-app` (ou qualquer nome único)
   - **Region**: Escolha a região mais próxima de você
   - **Branch**: `main`
   - **Root Directory**: (deixe em branco)
   - **Runtime**: `Python 3`
   - **Build Command**:
     ```
     pip install -r requirements.txt
     ```
   - **Start Command**:
     ```
     python run.py
     ```
   - **Instance Type**: `Free` (ou conforme necessário)

5. **Variáveis de Ambiente (Opcional)**
   - Clique em "Advanced"
   - Adicione variáveis se necessário:
     - `PORT`: 10000 (Render define automaticamente)
     - `PYTHON_VERSION`: 3.11.0

6. **Deploy**
   - Clique em "Create Web Service"
   - Aguarde o build e deploy (pode levar 2-5 minutos)
   - Quando concluído, você verá "Live" no topo da página

7. **Acessar a Aplicação**
   - O Render fornecerá uma URL como: `https://checklist-app-xxxx.onrender.com`
   - Clique na URL para acessar seu app!

### Método B: Deploy usando Blueprint (render.yaml)

1. No Render Dashboard, vá em "Blueprints"
2. Clique em "New Blueprint Instance"
3. Conecte seu repositório do GitHub
4. O Render detectará automaticamente o arquivo `render.yaml`
5. Clique em "Apply"
6. Aguarde o deploy

## ✅ Verificação

Após o deploy, teste:

1. Acesse a URL fornecida pelo Render
2. Teste o login/registro
3. Crie um checklist de teste
4. Verifique as funcionalidades de exportação

## 🔧 Comandos Úteis

### Testar localmente antes do deploy:

```bash
# Instalar dependências Python
pip install -r requirements.txt

# Executar aplicação
python run.py

# Acesse: http://localhost:5000
```

### Fazer rebuild no Render:

1. Vá para o dashboard do seu service
2. Clique em "Manual Deploy"
3. Selecione "Clear build cache & deploy"

### Ver logs:

1. No dashboard do service
2. Clique em "Logs" no menu lateral
3. Veja os logs em tempo real

## 🐛 Troubleshooting

### Problema: Build falha

**Solução**: Verifique se o `requirements.txt` está correto e todos os arquivos foram commitados:
```bash
git status
git add .
git commit -m "Fix build issues"
git push
```

### Problema: App não inicia

**Solução**: Verifique os logs no Render. Possíveis causas:
- Porta incorreta (use `PORT` do ambiente)
- Caminho incorreto para o `dist/`
- Dependências faltando

### Problema: Página em branco

**Solução**:
1. Verifique se a pasta `dist/` existe no repositório
2. Se não, faça rebuild do frontend:
   ```bash
   npm run build
   git add dist/
   git commit -m "Add dist folder"
   git push
   ```

## 🔄 Atualizações

Para atualizar o app no Render:

```bash
# Fazer mudanças no código
# ...

# Commit e push
git add .
git commit -m "Descrição das mudanças"
git push

# O Render fará deploy automaticamente!
```

## 💡 Dicas

1. **Free Tier do Render**: O plano gratuito hiberna após 15 minutos de inatividade. A primeira requisição pode demorar ~30s.

2. **Builds Automáticos**: Por padrão, o Render faz rebuild a cada push na branch `main`.

3. **Domínio Customizado**: No dashboard do service, você pode adicionar um domínio personalizado em "Settings" → "Custom Domain".

4. **HTTPS**: O Render fornece HTTPS automaticamente para todos os apps.

5. **Logs Persistentes**: Use "Logs" no dashboard para debug em tempo real.

## 📚 Recursos Adicionais

- [Documentação do Render](https://render.com/docs)
- [Render Community Forum](https://community.render.com/)
- [Render Status](https://status.render.com/)

## 🆘 Suporte

Se encontrar problemas:
1. Verifique os logs no Render
2. Consulte a documentação oficial
3. Verifique se todos os arquivos necessários estão no repositório

---

**Pronto!** 🎉 Seu Sistema de Checklist está agora no ar!
