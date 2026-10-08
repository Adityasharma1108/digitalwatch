FROM nginx:alpine
COPY digitalwatch.html /usr/share/nginx/html/index.html
COPY style2.css /usr/share/nginx/html/style2.css
COPY time.js /usr/share/nginx/html/time.js