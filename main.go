package main

import (
	"log"
	"net/http"
)

func main() {
	webServer := http.FileServer(http.Dir("./App"))
	http.Handle("/", webServer)

	log.Panic(http.ListenAndServe("127.0.0.1:8080", nil))
}