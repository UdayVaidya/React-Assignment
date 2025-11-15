# 📇 Employee Directory (React)

A simple and clean **Employee Management System** built with **React**.  
This app allows you to **search, add, edit, and delete employees**, with data stored in **localStorage** for persistence.

Ideal for learning **React CRUD**, component communication, props/state flow, form handling, and state management.

---

## 🚀 Features

### 🔍 Search Employees
- Search by **name**
- Filter by **department**
- Real-time updates

### 🧑‍💼 Manage Employees
- Add new employee  
- Edit existing employee  
- Delete employee  
- Includes basic form validation

### 💾 Local Storage Persistence
- Data stays even after page refresh  
- No backend required

### 📦 Reusable Components
- `SearchBar`
- `EmployeeCard`
- `EmployeeForm`
- `EmployeeList` (main logic container)

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React** | UI development |
| **TailwindCSS / CSS** | Styling |
| **LocalStorage** | Client-side persistence |
| **Vite** | Project setup |

---

## 📁 Folder Structure

```
src/
│── components/
│   ├── SearchBar.jsx
│   ├── EmployeeCard.jsx
│   ├── EmployeeForm.jsx
│
│── pages/
│   ├── EmployeeList.jsx
│
│── assets/
│   └── styles/
│       └── EmployeeForm.css
│
│── App.jsx
│── main.jsx
```

---

## 🔧 Installation & Setup

### 1. Clone the repository  
```
git clone https://github.com/your-username/employee-directory.git
```

### 2. Install dependencies  
```
npm install
```

### 3. Run the development server  
```
npm run dev
```

### 4. Build for production  
```
npm run build
```

---

## 🧩 How It Works

### **EmployeeList.jsx**
- Holds main employee data  
- Handles Add, Edit, Delete  
- Syncs state to localStorage  
- Filters employees using search fields

### **EmployeeForm.jsx**
- Reusable form for Add + Edit  
- Pre-fills values in edit mode  
- Sends data back using onSave()

### **SearchBar.jsx**
- Sends search input to parent  
- Filters employees in real-time

### **EmployeeCard.jsx**
- Displays employee info  
- Edit/Delete controls  

---

## 📊 Example Employee Object

```
{
  "id": 1,
  "name": "John Doe",
  "role": "Frontend Developer",
  "department": "Engineering"
}
```

---

## 📝 Future Improvements

- Add profile picture upload  
- Add sorting  
- Add pagination  
- Add toast notifications  
- Add backend support  
- Add dark mode  

---

## 🤝 Contributing

Pull requests and suggestions are welcome.

---

## 📜 License

MIT License.
