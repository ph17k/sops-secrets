# SOPS Secrets Action

A GitHub Action to decrypt and read secrets from SOPS-encrypted files in your workflows.

## Features

- Decrypts SOPS-encrypted YAML files
- Automatically flattens nested structures for easy access
- Exposes secrets as step outputs
- Masks secret values in logs for security

## Prerequisites

- SOPS must be installed and available in your workflow environment

## Usage

### Basic Example (AGE)

```yaml
steps:
  - name: Setup SOPS
    uses: ph17k/setup-sops@v1
    with:
      age-key: ${{ secrets.AGE_PRIVATE_KEY }}

  - name: Descrypt secrets
    id: secrets
    uses: ph17k/sops-secrets@v1
    with:
      path: secrets.yaml

  - name: Use secrets
    run: |
      echo "Using API key: ${{ steps.secrets.outputs.api_key }}"
```

## Inputs

| Input | Description | Required |
|-------|-------------|----------|
| `path` | Path to the SOPS-encrypted YAML file | Yes |

## Outputs

The action flattens the YAML structure and exposes each key as an output. Nested keys are joined with two underscores `__`.

### Example

Given a SOPS-encrypted `secrets.yaml`:

```yaml
appname: my-app
api_key: my-secret-key
database:
  host: db.example.com
  username: admin
  password: secret123
config:
  nested:
    value: deep-secret
jsondata: |
  {
    "mykey": "myvalue"
  }
```

The following outputs will be available:

- `appname`: `my-app`
- `api_key`: `my-secret-key`
- `database__host`: `db.example.com`
- `database__username`: `admin`
- `database__password`: `secret123`
- `config__nested__value`: `deep-secret`
- `jsondata`: `{\n"mykey": "myvalue"\n}`

Access them in subsequent steps:

```yaml
- name: Use secrets
  run: |
    echo "API Key: ${{ steps.secrets.outputs.api_key }}"
    echo "DB Host: ${{ steps.secrets.outputs.database__host }}"
```

## Security

- All secret values are automatically masked in GitHub Actions logs
- Ensure your SOPS encryption keys are stored as GitHub Secrets
- Never commit unencrypted secrets or encryption keys to your repository

## Related Resources

- [SOPS Documentation](https://github.com/getsops/sops)
- [age Documentation](https://github.com/FiloSottile/age)

## License

See [LICENSE](LICENSE) file.
