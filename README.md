# Duality

Editor web de embeds da Kiana. Nyvora: coming soon.

## Instalação no Termux

Clone os repositórios lado a lado (se Kiana já existe, não clone novamente).

```sh
cd ~
git clone https://github.com/gustavobeckend/Duality.git
cd Duality
npm install
npm run check
cd ~/Kiana
git pull
npm install
```

No .env da Kiana, adicione:

```dotenv
DUALITY_PATH=/data/data/com.termux/files/home/Duality
DUALITY_URL=https://SEU-DOMINIO
DUALITY_CLIENT_SECRET=SEGREDO_OAUTH2_KIANA
DUALITY_PORT=8787
```

Ajuste DUALITY_PATH para o caminho absoluto real. No Discord Developer Portal, na aplicação Kiana, registre em OAuth2 a redirect URI exata https://SEU-DOMINIO/api/callback. Configure um túnel HTTPS para http://127.0.0.1:8787. Não compartilhe o client secret nem o token.

Inicie Kiana normalmente (npm start). O servidor web inicia no mesmo processo. Use /embed, selecione o canal e clique Criar embed. Sem configuração ou listener disponível, o editor legado continua ativo.

Modelos e publicações compartilham data/embed-manager.json da Kiana. Uploads são armazenados em Duality/uploads e servidos por URL pública aleatória. Faça backups. Evite edição simultânea pelo editor legado e web; o JSON não oferece transações compartilhadas. O editor usa embeds tradicionais, não Components V2. Teste OAuth, publicação e ações no Discord antes de produção.
