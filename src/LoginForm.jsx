import { useState } from "react";
import InputField from "./InputField";
import Button from "./Button";
import Card from "./Card";

function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!username || !password) {
      alert("Enter both fields to race!");
      return;
    }
    alert(`Welcome, racer ${username}!`);
  };

  return (
    <Card title="INITIAL D LOGIN">
      <form onSubmit={handleLogin}>
        <InputField
          label="Driver Name"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="Takumi Fujiwara"
        />
        <InputField
          label="Garage Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />
        <Button label="Start Engine" color="blue" type="submit" />
      </form>
    </Card>
  );
}

export default LoginForm;
