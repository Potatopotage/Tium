FROM nginx:alpine
COPY ./conf.d/*.conf /etc/nginx/*.conf
EXPOSE 80 443
CMD ["nginx", "-g", "daemon off;"]
