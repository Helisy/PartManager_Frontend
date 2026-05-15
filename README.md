# PartManager Frontend

## About the project

**PartManager** is a system designed for managing furniture parts, ensuring standardization, traceability, and reuse.

The system allows:

- Registration of parts with a **unique ID**
- Guarantee of **no duplicate** parts
- Definition of part characteristics, such as:
  - Edgebanding on sides
  - Side and front drill holes
  - Grooves
- Creation of **products (furniture items)** that group parts
- Association of additional items to furniture (screws, brackets, etc.)

This makes it possible to know exactly which parts make up each piece of furniture and to reuse existing parts.

---

## Features

Based on the registered data, the system enables:

- **Inventory management**
  - Each storage location holds parts by ID
- **Dispatching**
  - Guides the user on where to collect each part to assemble a specific furniture item
- **Integration with other applications**
  - Data conversion via API
  - Direct sending to wood cutting/processing machines
- **Part reuse**
  - Makes it easier to create new furniture using existing parts

---

## How to run the project

### 1. Environment variables

Create a `.env` file with the following configuration:

```
VITE_API_URL=<PartManager_Backend URL>
```

### 3. Run the project (development)

```bash
npm install
npm run dev
```

### 4. Build and run (production)

```bash
npm run build
npm start
```

### 5. Start the Backend
Go to the PartManager Backend repository and follow the instructions there.