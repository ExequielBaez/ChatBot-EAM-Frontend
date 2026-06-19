FROM node:23-bullseye-slim as eamBot
ENV TZ=America/Argentina/Buenos_Aires
WORKDIR /app
COPY package*.json ./
RUN npm i dayjs timezone && npm cache clean --force
COPY . .
#ARG PORT esta usaba antes 
EXPOSE 3000
CMD ["npm", "start"]
