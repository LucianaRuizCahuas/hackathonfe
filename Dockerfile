# Etapa base: construir el proyecto Angular
FROM node:22-alpine

# Crear directorio de trabajo
WORKDIR /app

# Copiar los archivos de dependencias primero (mejor caché)
COPY package*.json ./

# Instalar dependencias + Angular CLI globalmente
RUN npm install -g @angular/cli && npm install --legacy-peer-deps

# Copiar todo el código de la app
COPY . .

# Compilar la app Angular (modo producción)
RUN npm run build

# Exponer el puerto 4200 (para desarrollo)
EXPOSE 4200

# Iniciar el servidor Angular
ENTRYPOINT ["npm", "start"]



# docker build -t juan321/front-end:1.0 .
# docker run -d -p 4200:4200 --name angular juan321/front-end:1.0