# TaskFlow API

Local base URL: `http://localhost:5000`

Only the health endpoint exists so far. The task endpoints will be documented here once they are implemented.

## Response structure

Success:

```json
{ "success": true, "message": "Description of the result", "data": {} }
```

Error:

```json
{ "success": false, "message": "Description of the problem" }
```

## GET /api/health

Confirms that the server is running. It does not check the database.

**Response: 200**

```json
{
  "success": true,
  "message": "TaskFlow API is running",
  "data": { "status": "ok", "timestamp": "2026-12-23T04:48:34.892Z" }
}
```

## General errors

| Status | When |
| --- | --- |
| 400 | The request body is not valid JSON |
| 404 | The route does not exist |
| 500 | Unexpected server error |
