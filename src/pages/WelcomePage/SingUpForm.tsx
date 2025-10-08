// src/pages/WelcomePage/SignUpForm.tsx
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import styled from "styled-components";
import { useAuth } from "../../context/AuthContext/AuthContext";
import { useNavigate } from "react-router-dom";
import api from "../../api";
import {
  StyledButton,
  StyledInput,
  StyledErrorMessage,
} from "../../components/UI/FormElements";

// --- Styles for the form layout ---
const FormContainer = styled(Form)`
  display: flex;
  flex-direction: column;
  gap: 10px; // Зменшимо gap, бо помилка тепер має свій відступ
  width: 100%;
  max-width: 320px;
`;

const FieldContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

// --- Validation Schema using Yup ---
const SignUpSchema = Yup.object().shape({
  firstName: Yup.string()
    .min(2, "Too Short!")
    .max(25, "Too Long!")
    .required("First name is required"),
  lastName: Yup.string()
    .min(2, "Too Short!")
    .max(25, "Too Long!")
    .required("Last name is required"),
  login: Yup.string()
    .min(3, "Too Short!")
    .max(10, "Too Long!")
    .matches(/^[a-zA-Z0-9]+$/, "Only letters and numbers are allowed")
    .required("Login is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(7, "Password must be at least 7 characters")
    .max(30, "Too Long!")
    .required("Password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords must match") // Перевірка на співпадіння
    .required("Password confirmation is required"),
});

// // --- Props for the component ---
// interface SignUpFormProps {
//   onSuccess: () => void; // Функція, яка буде викликана при успішній реєстрації
// }

export const SignUpForm = () => {
  const { login } = useAuth(); // <-- Отримуємо функцію login
  const navigate = useNavigate();
  return (
    <Formik
      initialValues={{
        firstName: "",
        lastName: "",
        login: "",
        email: "",
        password: "",
        confirmPassword: "",
        general: "",
      }}
      validationSchema={SignUpSchema}
      onSubmit={async (values, { setSubmitting, setFieldError }) => {
        try {
          // Відправляємо дані на бекенд, без confirmPassword
          const { confirmPassword, ...dataToSend } = values;
          console.log("Sending data to backend:", dataToSend);

          const response = await api.post("/customers", dataToSend);

          // --- НОВА ЛОГІКА: АВТОМАТИЧНИЙ ЛОГІН ---
          const { token, user } = response.data;
          if (token && user) {
            // Авторизуємо користувача в контексті
            login(user, token);
            // Перенаправляємо на головну сторінку
            navigate("/home");
          } else {
            // Цього не повинно статися, якщо бекенд працює правильно
            throw new Error("Automatic login failed after registration.");
          }
        } catch (err: any) {
          console.error("Backend response error:", err.response?.data);

          const errorMessage =
            err.response?.data?.message ||
            "Registration failed. Please try again.";
          // Встановлюємо глобальну помилку, яку можна показати над формою
          setFieldError("general", errorMessage);
          console.error("Sign up failed:", err);
        } finally {
          setSubmitting(false);
        }
      }}
    >
      {({ errors, touched, isSubmitting }) => (
        <FormContainer>
          <FieldContainer>
            <Field
              as={StyledInput}
              name="firstName"
              placeholder="First Name"
              $hasError={touched.firstName && !!errors.firstName}
            />
            <ErrorMessage name="firstName" component={StyledErrorMessage} />
          </FieldContainer>

          <FieldContainer>
            <Field
              as={StyledInput}
              name="lastName"
              placeholder="Last Name"
              $hasError={touched.lastName && !!errors.lastName}
            />
            <ErrorMessage name="lastName" component={StyledErrorMessage} />
          </FieldContainer>

          <FieldContainer>
            <Field
              as={StyledInput}
              name="login"
              placeholder="Login"
              $hasError={touched.login && !!errors.login}
            />
            <ErrorMessage name="login" component={StyledErrorMessage} />
          </FieldContainer>

          <FieldContainer>
            <Field
              as={StyledInput}
              name="email"
              type="email"
              placeholder="Email"
              $hasError={touched.email && !!errors.email}
            />
            <ErrorMessage name="email" component={StyledErrorMessage} />
          </FieldContainer>

          <FieldContainer>
            <Field
              as={StyledInput}
              name="password"
              type="password"
              placeholder="Password"
              $hasError={touched.password && !!errors.password}
            />
            <ErrorMessage name="password" component={StyledErrorMessage} />
          </FieldContainer>

          <FieldContainer>
            <Field
              as={StyledInput}
              name="confirmPassword"
              type="password"
              placeholder="Confirm Password"
              $hasError={touched.confirmPassword && !!errors.confirmPassword}
            />
            <ErrorMessage
              name="confirmPassword"
              component={StyledErrorMessage}
            />
          </FieldContainer>

          {/* Показуємо загальну помилку від сервера */}
          {errors.general && (
            <StyledErrorMessage>{errors.general}</StyledErrorMessage>
          )}

          <StyledButton type="submit" $primary disabled={isSubmitting}>
            {isSubmitting ? "Creating..." : "Sign Up"}
          </StyledButton>
        </FormContainer>
      )}
    </Formik>
  );
};
