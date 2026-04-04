import TodoForm from "./components/TodoForm";
import { Col, Row, Container, ListGroup } from "react-bootstrap";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";

const HomePage = () => {
  const [todos, setTodos] = useState([]);

  const handleSubmit = (data) => {
    setTodos([{ ...data, id: uuidv4(), isCompleted: false }, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo,
      ),
    );
  };
  const incompleteTodos = todos.filter((todo) => !todo.isCompleted);
  const completedTodos = todos.filter((todo) => todo.isCompleted);
  const sortedTodos = [...incompleteTodos, ...completedTodos];
  return (
    <div>
      <Container>
        <Row>
          <Col xs={4}>
            <TodoForm onSubmit={handleSubmit} />
          </Col>
          <Col xs={8}>
            <ListGroup>
              {sortedTodos.map((item) => (
                <ListGroup.Item
                  key={item.id}
                  onClick={() => toggleTodo(item.id)}
                  style={{
                    cursor: "pointer",
                    textDecoration: item.isCompleted ? "line-through" : "none",
                    opacity: item.isCompleted ? 0.6 : 1,
                    backgroundColor: item.isCompleted ? "#f0f0f0" : "white",
                  }}
                >
                  {item.title}
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default HomePage;
