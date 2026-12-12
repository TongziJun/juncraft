FROM node:20-alpine

WORKDIR /app

# 壳子无第三方依赖，直接拷贝即可
COPY package.json server.js ./
COPY data ./data

ENV PORT=8787
EXPOSE 8787

# 建议运行时挂载 /app/data 到宿主机，避免容器重建丢积分
VOLUME ["/app/data"]

CMD ["node", "server.js"]
