#!/usr/bin/env bash

docker composedown

docker stop app-ia

docker rm app-ia

gradle clean build install test

cd moving-objects-gui || exit
yarn install --force
yarn build
cd ..

docker composeup -d --build --remove-orphans
