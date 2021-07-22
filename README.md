# Meet Shah | Portfolio | Enhance Your Business

The Portfolio to showcase the skills and share the contact information

### Steps that you have to follow to upload to heroku

Assuming that you have git cli installed

```sh
$ heroku login
```

Follow the steps as heroku suggests

```sh
$ git clone https://github.com/meet2410shah/meet2410shah
```

```sh
$ heroku git:remote -a meet2410shah
```

Make changes to your local repo and push it to the remote repo. Then ...
```sh
$ cd meet2410shah
```

```sh
$ git pull
```

```sh
$ git push heroku master
```

That's it Your changes been updated to the heroku server.
