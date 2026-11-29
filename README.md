# Mandatory_ll_NodeJS

A website with login and signup (flip card)

Lack of email/password or wrong email/password will give an error with toast notifications (using svelte-french-toast)

When logged in you will be congratulated with confetti (canvas-confetti)

When signing up there is a welcome e-mail "sent out" using nodemailer.

It is not possible to gain access without logging in first.

## How to run the application

cd server
npm install

create .env, use .env.example to find out what is needed

npm run create-database
nodemon app.js

cd client
npm install

create .env, base it off .env.example

npm run dev