// ----------- Form Logic -------------

export const initialState = {
  firstName: "",
  lastName: "",
  college: "AGH B2C",
  passoutYear: "2024",
  department: "CSE",
  ugpg: "UG",
  email: "",
  mobile: "",
  password: "",
  confirmPassword: "",
};

export const validatePassword = (password) => {
  return {
    length: password.length >= 8,
    lowercase: /[a-z]/.test(password),
    uppercase: /[A-Z]/.test(password),
    number: /\d/.test(password),
    specialChar: /[@$!%*?&#]/.test(password),
  };
};


// ---------- CSS (Style Objects) -----------

export const styles = {
  container: {
    width: "80%",
    margin: "40px auto",
    padding: "40px",
    background: "#f3f3f3",
    borderRadius: "10px",
    fontFamily: "Arial",
  },
  row: {
    display: "flex",
    gap: "10px",
    marginBottom: "10px",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid gray",
  },
  button: {
    background: "red",
    color: "white",
    padding: "10px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  },
  showBtn: {
    padding: "10px",
    background: "#333",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  rule: (valid) => ({
    color: valid ? "green" : "red",
    fontSize: "14px",
  }),
};
