FROM ubuntu

RUN apt update && apt install -y tshark

WORKDIR /app

COPY monitor.sh .

RUN chmod +x monitor.sh

CMD ["./monitor.sh"]