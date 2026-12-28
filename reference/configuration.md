# Configuration

For people running the node from source. With Metavinci, none of this needs setting.

The node reads these from the environment, or from a `.env` file beside it.

| Variable | Default | Meaning |
|---|---|---|
| `PINTHEON_DATA_DIR` | A per-user data folder | Where everything is kept |
| `PINTHEON_NETWORK` | `testnet` | `testnet` or `mainnet` |
| `PINTHEON_IPFS_DAEMON` | `http://127.0.0.1:5001` | The IPFS store's address |
| `PINTHEON_PORT` | `9999` | Port of the development server |
| `PINTHEON_HOST` | `127.0.0.1` | Address the development server listens on. Leave it |
| `PINTHEON_ADMIN_HOSTS` | none | Extra names the admin page answers to, comma separated |
| `PINTHEON_MAX_UPLOAD_MB` | `1024` | Largest upload |
| `PINTHEON_SITE_MAX_MB` | `4096` | Most a website may unpack to |
| `PINTHEON_SITE_MAX_FILES` | `100000` | Most files in a website |

## Running it

```bash
python pintheon.py --preview     # the admin page on sample data, at /preview
python pintheon.py --debug       # a development node on port 5000
```

`python pintheon.py` is a development server: plain HTTP, with the admin and public doors on one port. Keep it on your own machine.

A node others can reach runs behind a web server that provides TLS and keeps the two doors on separate ports, as the container image does:

```bash
gunicorn --workers 1 --timeout 1800 --bind unix:pintheon.sock wsgi:app
```

Run one worker. The node keeps session state in memory.

## The admin page's names

The admin page answers to `localhost`, `127.0.0.1`, `::1` and `local.pintheon.com`, and refuses every other name. Add to `PINTHEON_ADMIN_HOSTS` only for a name that reaches this machine and nothing else.
