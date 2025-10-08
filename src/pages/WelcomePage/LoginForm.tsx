// src/pages/WelcomePage/LoginForm.tsx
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

const FormContainer = styled(Form)`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  max-width: 320px;
`;

const FieldContainer = styled.div`
  display: flex;
  flex-direction: column;
`;

const LoginSchema = Yup.object().shape({
  loginOrEmail: Yup.string().required("Login or Email is required"),
  password: Yup.string().required("Password is required"),
});

export const LoginForm = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  return (
    <Formik
      initialValues={{ loginOrEmail: "", password: "", general: "" }}
      validationSchema={LoginSchema}
      onSubmit={async (values, { setSubmitting, setFieldError }) => {
        try {
          const { general, ...dataToSend } = values;
          const response = await api.post("/customers/login", dataToSend);
          const { token, user } = response.data;
          if (token && user) {
            login(user, token);
            navigate("/home");
          } else {
            throw new Error("Token not found in response");
          }
        } catch (err: any) {
          const errorMessage =
            err.response?.data?.message ||
            "Invalid credentials or server error.";
          setFieldError("general", errorMessage);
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
              name="loginOrEmail"
              placeholder="Login or Email"
              $hasError={touched.loginOrEmail && !!errors.loginOrEmail}
            />
            <ErrorMessage name="loginOrEmail" component={StyledErrorMessage} />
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

          {errors.general && (
            <StyledErrorMessage>{errors.general}</StyledErrorMessage>
          )}

          <StyledButton type="submit" $primary disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Log In"}
          </StyledButton>
        </FormContainer>
      )}
    </Formik>
  );
};
