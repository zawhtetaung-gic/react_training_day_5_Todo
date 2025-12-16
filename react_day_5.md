# React training Day 5

# Section 1 — Handling Input Fields in React (Controlled Components)

In this section, we learn how React handles form inputs using **state**.  
This concept is extremely important because almost all real-world React apps use forms.

---

## 📘 Concept: Controlled Components

In React, an input field is called a **controlled component** when:

- The input value is stored in **state**
- The input value is updated using `setState`
- React fully controls the input value

This gives us:

- Real-time access to input data
- Better validation
- Predictable UI behavior

---

This example shows how to handle a single input field in React using the `onChange` event.

## 📘 1. Code Example

```jsx
import React, { useState } from "react";

const Form = () => {
  const [name, setName] = useState("");

  const handleChange = (e) => {
    console.log(e);
    //console.log(e.target.value);
  };

  return (
    <div>
      <form>
        <input
          type="text"
          value={name}
          onChange={function demo(e) {
            handleChange(e);
          }}
        />
      </form>
    </div>
  );
};

export default Form;
```

```jsx
import React, { useState } from "react";

const Form = () => {
  const [name, setName] = useState("");

  const handleChange = (e) => {
    console.log(e.target.value);
  };

  return (
    <div>
      <form>
        <input type="text" value={name} onChange={(e) => handleChange(e)} />
      </form>
    </div>
  );
};

export default Form;
```

```jsx
import { useState } from "react";

const One_Form = () => {
  const [name, setName] = useState("");
  // const handleChange = (e) => {
  //   setName(e.target.value);
  //   // console.log(e);
  //   console.log("something changed");
  // };

  return (
    <div>
      <label>Name: </label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
    </div>
  );
};

export default One_Form;
```

## 📝 Code Explanation

- `useState("")`

  - Creates a state variable named `name`
  - The initial value is an empty string

- `value={name}`

  - The input’s value is controlled by React state
  - React decides what appears inside the input field

- `onChange={(e) => setName(e.target.value)}`
  - Runs every time the user types in the input
  - Updates the state with the latest value from the input

---

## 🔄 React Data Flow (Controlled Input)

- User types in the input  
  ↓
- `onChange` event is triggered  
  ↓
- State is updated using `setName`  
  ↓
- Component re-renders  
  ↓
- Input value updates automatically based on state

## 🧪 1. Practice Exercise

### Exercise: Character Counter

1. Using the same `name` state:
   - Display the total number of characters typed.
2. Show a warning message:
   - `"Too long"` if the name is more than 10 characters.

---

# Section 2 Handling Multiple Inputs in React

## 📘 Problem Scenario

When handling multiple input fields using a **single state object**, beginners often run into a common issue:  
**typing in one input clears the other input**.

Let’s understand why this happens.

---

## ❌ Incorrect Approach (Overwriting State)

```jsx
import React, { useState } from "react";

const Two_Multi_Input = () => {
  const [name, setName] = useState({
    firstName: "",
    lastName: "",
  });

  return (
    <div>
      <p>First Name is {name.firstName}</p>
      <p>Last Name is {name.lastName}</p>

      <form>
        <input
          type="text"
          value={name.firstName}
          onChange={(e) => setName({ firstName: e.target.value, lastName: "" })}
        />

        <input
          type="text"
          value={name.lastName}
          onChange={(e) => setName({ firstName: "", lastName: e.target.value })}
        />
      </form>
    </div>
  );
};

export default Two_Multi_Input;
```

## 📝 What Goes Wrong Here?

Every time `setName()` is called:

- The **entire state object is replaced**
- React does **not merge object values automatically**
- The other field is reset to an empty string

---

### Example

Typing in **First Name**:

```js
setName({ firstName: "John", lastName: "" });
```

Typing in **Last Name**:

```js
setName({ lastName: "John", firstName: "" });
```

Result:
👉 One field updates, the other disappears.

---

## ✅ Correct Approach — Using the Spread Operator

To correctly handle multiple input fields stored inside **one state object**, we must **preserve the existing state** when updating a single field.

This is done using the **spread operator (`...`)**.

---

### 💻 Code Example

```jsx
import React, { useState } from "react";

const Two_Multi_Input = () => {
  const [name, setName] = useState({
    firstName: "",
    lastName: "",
  });

  return (
    <div>
      <p>First Name is {name.firstName}</p>
      <p>Last Name is {name.lastName}</p>

      <form>
        <input
          type="text"
          value={name.firstName}
          onChange={(e) =>
            setName({
              ...name,
              firstName: e.target.value,
            })
          }
        />

        <input
          type="text"
          value={name.lastName}
          onChange={(e) =>
            setName({
              ...name,
              lastName: e.target.value,
            })
          }
        />
      </form>
    </div>
  );
};

export default Two_Multi_Input;
```

### 📝 Explanation

- `{ ...name }`

  - Copies all existing properties from the current state object

- `firstName` or `lastName`

  - Only the specified field is updated

- The other field remains unchanged

## 🧪 2. Practice Exercise

1. Add a third input field called `email`.
2. Store the `email` value inside the same `name` state object.
3. Update each input field (`firstName`, `lastName`, `email`) without clearing the others when typing.

---

## Section 3 - Handling Form Submission in React

In React, **form submission** normally causes a page reload.  
To prevent this, we use `e.preventDefault()` inside the submit handler.

---

### 💻 Code Example

```jsx
import React, { useState } from "react";

const Three_Form_Submit = () => {
  const [name, setName] = useState({
    firstName: "",
    lastName: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page reload
    console.log("submitted name: ", name);
  };

  return (
    <div>
      <p>First Name is {name.firstName}</p>
      <p>Last Name is {name.lastName}</p>
      <form>
        <input
          style={{ marginRight: "20px" }}
          type="text"
          value={name.firstName}
          onChange={(e) => setName({ ...name, firstName: e.target.value })}
        />

        <input
          type="text"
          value={name.lastName}
          onChange={(e) => setName({ ...name, lastName: e.target.value })}
        />

        <button type="submit" onClick={handleSubmit}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default Three_Form_Submit;
```

## ⚠️ What Happens Without `e.preventDefault()`

If you **do not use `e.preventDefault()`** in a React form submit handler, the browser will:

- Perform the **default form submission** behavior
- Reload the page immediately

---

### Example Without `preventDefault`

```jsx
const handleSubmit = (e) => {
  // e.preventDefault();
  console.log(name);
};
```

If you **do not use `e.preventDefault()`** in a React form submit handler, the browser will:

- Perform the **default form submission** behavior
- Reload the page immediately

### Result

- The form submits
- Page reloads instantly
- `console.log(name)` may **not appear** in the console
- Any unsaved state is lost because the component is re-rendered

### Key Points

- React state is **in-memory**
- If the page reloads, all state resets to its initial value
- `e.preventDefault()` is required to **stay on the page** and log/use the state data

---

# Section 4 - Todo App — Step 1: Handling a Single Todo Input

This section starts the **Todo App** by handling a single input field and storing its value in state.

---

## 📘 1. Code Example

```jsx
import React, { useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState("");

  return (
    <div>
      <form>
        <input
          type="text"
          placeholder="Enter todo"
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
    </div>
  );
};

export default Todo;
```

## 📝 What This Code Does

- `useState("")` creates a state variable called `todo` to store the current input value.

- The input field is a **controlled component**:

  - `value={todo}` means the input value is controlled by React state.
  - `onChange` runs every time the user types in the input field.

- `setTodo(e.target.value)` updates the state with the latest text entered by the user, keeping the UI and state in sync.

---

# Todo App – Adding Multiple Todos Using State

## Todo.jsx

```jsx
import React, { useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTodos([todo]);
    setTodo("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          onChange={(e) => setTodo(e.target.value)}
          type="text"
          placeholder="Enter todo"
          value={todo}
        />
        <button type="submit">Add</button>
      </form>

      {console.log(todos)}
    </div>
  );
};

export default Todo;
```

## What Your Current Code Does

```js
setTodos([todo]);
```

- Every time the form is submitted, this line **creates a new array** with **only one element**.
- That element is the **current value of `todo`**.
- React then **replaces** the old `todos` array with this new array.

## Example Behavior

### Step 1

Type `"Buy milk"` → submit

```js
todos = ["Buy milk"];
```

### Step 2

Type `"Read book"` → submit

```js
todos = ["Read book"];
```

## ❗ Important Note

The previous value (`"Buy milk"`) is **lost** because you are **not keeping the old array**.

When you write:

```js
setTodos([todo]);
```

You are **overwriting the state** instead of appending to it.

## **What This Means**

- `todos` already contains previous items

- `[todo]` creates a **brand new array** with only one element

- React replaces the old state with this new array

- Result: only the **latest todo** remains

## ✅ Correct Way — Keep Previous Todos Using Spread Operator

To keep all previous todos and add a new one, **do not overwrite the array**.

### ✅ Correct Code (Keeps Old + Adds New)

```jsx
setTodos([...todos, todo]);
```

### What This Does

- `...todos` → copies all existing todos

- `todo` → adds the new value at the end

- Creates a **new array** with old + **new data**

- React updates state correctly

### ✅ Full Fixed

```jsx
import React, { useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTodos([...todos, todo]);
    setTodo("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          onChange={(e) => setTodo(e.target.value)}
          type="text"
          placeholder="Enter todo"
          value={todo}
        />
        <button type="submit">Add</button>
      </form>

      {console.log(todos)}
    </div>
  );
};

export default Todo;
```

---

# Displaying Todos in React

In this section, we learn how to **display a list of todos** using state and `.map()`.

---

## 📘 1. Full Code Example

```jsx
import React, { useState } from "react";

const Todo = () => {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setTodos([...todos, todo]); // Keep previous todos and add new
    setTodo(""); // Clear input after submit
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          onChange={(e) => setTodo(e.target.value)}
          type="text"
          placeholder="Enter todo"
          value={todo}
        />
        <button type="submit">Add</button>
      </form>
      {/* {todos} */}
      {todos.map((item, index) => (
        <h3 key={index}>{item}</h3>
      ))}
    </div>
  );
};

export default Todo;
```

## 📝 2. Explanation

- `todos.map(...)` → Loops through each todo in the array and returns a JSX element for each item.
- `<h3 key={index}>{item}</h3>` → Displays each todo inside an `<h3>` element.
- `key={index}` → Provides a unique identifier for each element so React can track changes efficiently.
- `setTodos([...todos, todo])` → Adds the new todo to the existing array of todos without overwriting previous ones.
- `setTodo("")` → Clears the input field after the form is submitted, so it’s ready for a new todo.

## Next is Creating a TodoItem Component

This section demonstrates how to **extract a separate component** for each todo item instead of rendering directly in the parent.

---

### 📘 1. TodoItem Component Example

```jsx
const TodoItem = ({ item }) => {
  return (
    <div>
      <h3>{item}</h3>
    </div>
  );
};

export default TodoItem;
```

## Section — Rendering Todo Items Using a Child Component

This section shows how to render each todo item using a separate **TodoItem** component.

---

### 📘 1. Mapping Todos to TodoItem

```jsx
{
  todos.map((item) => <TodoItem key={item} item={item} />);
}
```

### Explanation of Passing Todos to Child Component

When rendering a list of todos using a separate component:

- Each element in the `todos` array is passed to the `TodoItem` component as a **prop** named `item`.
- Using a separate component keeps the code **modular and reusable**.
- The `key` prop (`key={item}`) is required by React to efficiently track and update items in the list.
- This approach makes it easier to add additional functionality (like delete or edit) for individual todo items without cluttering the parent component.
