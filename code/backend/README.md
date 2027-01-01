# GroupSync Backend

## Start the backend

From this directory, create and activate a virtual environment and install dependencies (first time only):

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
```

Start the API:

```bash
python -m uvicorn app.main:app --reload --port 8000
```

Open the API docs at <http://localhost:8000/docs>.

## Demo login

- Email: `john.doe@mail.dcu.ie`
- Password: `password1`

Authentication currently uses mock data.

## Run tests

```bash
python -m pytest
```
