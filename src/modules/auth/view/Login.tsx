"use client";

import { useState, useTransition } from "react";
import { useNavigate } from "react-router-dom";
import { PasswordInput } from "@/components/ui/password-input";
import {
  Box,
  Button,
  Checkbox,
  Flex,
  Heading,
  Icon,
  Input,
  InputGroup,
  Link,
  Stack,
  Text,
  Image,
  Field,
} from "@chakra-ui/react";
import { toaster } from "@/components/ui/toaster";
import { loginSchema } from "../login.shema";
import { useAuthService } from "../auth.service";
import { ValidationMessage } from "@/helpers/ValidationMessage";
import { useSetAbilityFromUser } from "@/ability/AppAbilityProvider";
import { LuLock, LuMail } from "react-icons/lu";

const fontPoppins =
  '"Poppins", system-ui, -apple-system, BlinkMacSystemFont, sans-serif';
const fontInter =
  '"Inter", system-ui, -apple-system, BlinkMacSystemFont, sans-serif';

const inputStyles = {
  h: "52px",
  borderRadius: "10px",
  bg: "#f8fafc",
  borderWidth: "1px",
  borderColor: "#cbd5e1",
  color: "#0f172a",
  fontFamily: fontPoppins,
  fontSize: "14px",
  _placeholder: { color: "#6b7280" },
};

const iconInInputProps = {
  boxSize: "16px",
  color: "#64748b",
} as const;

const Login = () => {
  const [isPending, startTransition] = useTransition();
  const navigate = useNavigate();
  const { store } = useAuthService();
  const setAbilityFromUser = useSetAbilityFromUser();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<
    Partial<Record<keyof typeof form, string>>
  >({});
  const [keepSignedIn, setKeepSignedIn] = useState(false);

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const result = loginSchema.safeParse(form);

    if (!result.success) {
      const fieldErrors: typeof errors = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof typeof form;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});

    startTransition(async () => {
      const payload = { email: form.email, password: form.password };
      const loginResult = await store(payload);

      if (loginResult.error) {
        setErrors({ password: loginResult.error });
        toaster.create({
          title: "Login Failed",
          description: loginResult.error,
          type: "error",
          duration: 3000,
        });
        return;
      }

      toaster.create({
        title: "Login Successful",
        description: loginResult.message || "Logged in successfully",
        type: "success",
        duration: 3000,
      });

      if (loginResult?.data?.user) {
        setAbilityFromUser(loginResult.data.user);
      }

      navigate("/dashboard");
    });
  };

  return (
    <Flex
      minH="100vh"
      direction={{ base: "column", lg: "row" }}
      fontFamily={fontPoppins}
      bg="white"
    >
      {/* Left: hero */}
      <Box
        position="relative"
        flex={{ lg: "0 0 48%", base: "none" }}
        w={{ base: "full", lg: "auto" }}
        minH={{ base: "260px", lg: "100vh" }}
        alignSelf={{ base: "stretch", lg: "auto" }}
        overflow="hidden"
      >
        <Image
          src="/images/login-hero.png"
          alt=""
          position="absolute"
          inset={0}
          w="full"
          h="full"
          objectFit="cover"
          filter="blur(2px)"
        />
        <Box position="absolute" inset={0} bg="blackAlpha.700" aria-hidden />

        <Flex
          position="absolute"
          left={{ base: 6, md: 12 }}
          top={{ base: 6, md: 12 }}
          align="center"
          gap="12px"
        >
          <Image
            src="/images/host-logo.png"
            alt="Inno Entertainment"
            boxSize="36px"
            rounded="full"
            objectFit="cover"
          />
          <Stack gap={0}>
            <Text
              fontSize="22px"
              fontWeight="500"
              lineHeight="33px"
              letterSpacing="-0.26px"
              color="#f4e4c1"
              fontFamily={fontPoppins}
            >
              INNO ENTERTAINMENT
            </Text>
            <Text
              fontSize="10px"
              fontWeight="500"
              lineHeight="15px"
              letterSpacing="1.5px"
              color="rgba(244,228,193,0.4)"
              textTransform="uppercase"
              fontFamily={fontPoppins}
            >
              E-TICKET Admin Portal
            </Text>
          </Stack>
        </Flex>

        <Flex
          position="absolute"
          left={{ base: 6, md: 12 }}
          right={{ base: 6, md: 12 }}
          bottom={{ base: 6, md: 24 }}
          align="center"
          justify="space-between"
        >
          <Text
            fontSize="11px"
            letterSpacing="0.11px"
            lineHeight="16.5px"
            color="#929292"
            fontFamily={fontPoppins}
          >
            © 2026 All reserved by InnoScript
          </Text>
          <HStackDots />
        </Flex>
      </Box>

      {/* Right: form */}
      <Flex
        flex="1"
        bg="#f1f5f9"
        align="center"
        justify="center"
        py={8}
        px={{ base: 4, sm: 8, xl: "179px" }}
        minH={{ base: "min(560px, 70vh)", lg: "100vh" }}
      >
        <Box w="full" maxW="440px">
          <Stack
            bg="white"
            borderWidth="1px"
            borderColor="#e2e8f0"
            borderRadius="14px"
            p="32px"
            boxShadow="0px 1px 1.5px rgba(0,0,0,0.06), 0px 1px 1px rgba(0,0,0,0.06)"
          >
            <Flex gap="10px" align="center" mb="17px">
              <Image
                src="/images/host-logo.png"
                alt=""
                boxSize="36px"
                borderRadius="12px"
                objectFit="cover"
              />
              <Text
                fontSize="11px"
                fontWeight="500"
                letterSpacing="0.88px"
                color="#25165b"
                textTransform="uppercase"
              >
                Admin Portal
              </Text>
            </Flex>

            <Heading
              as="h2"
              fontSize="24px"
              fontWeight="500"
              lineHeight="36px"
              letterSpacing="-0.48px"
              color="#0f172a"
              mb="4px"
            >
              Welcome back
            </Heading>
            <Text
              fontFamily={fontInter}
              fontSize="13.5px"
              fontWeight="400"
              lineHeight="20.25px"
              letterSpacing="-0.135px"
              color="#64748b"
              mb="32px"
            >
              Sign in to the E-Ticket Service admin dashboard
            </Text>

            <Stack
              as="form"
              gap="20px"
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
            >
              <Field.Root invalid={!!errors.email}>
                <InputGroup
                  startElement={<Icon as={LuMail} {...iconInInputProps} />}
                >
                  <Input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    placeholder="Email Address"
                    aria-label="Email address"
                    value={form.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    {...inputStyles}
                  />
                </InputGroup>
                {errors.email && (
                  <Field.ErrorText mt={1}>{errors.email}</Field.ErrorText>
                )}
                <ValidationMessage field={"email"} />
              </Field.Root>

              <Field.Root invalid={!!errors.password} w="full">
                <Stack gap="6px" w="full" alignSelf="stretch">
                  <PasswordInput
                    id="login-password"
                    autoComplete="current-password"
                    placeholder="Password"
                    aria-label="Password"
                    value={form.password}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      handleChange("password", e.target.value)
                    }
                    startElement={<Icon as={LuLock} {...iconInInputProps} />}
                    {...inputStyles}
                  />
                  {/* <Flex justify="flex-end">
                    <Link
                      href="#"
                      fontFamily={fontPoppins}
                      fontWeight="500"
                      fontSize="12px"
                      lineHeight="18px"
                      color="#e53935"
                    >
                      Forgot password?
                    </Link>
                  </Flex> */}
                </Stack>
                {errors.password && (
                  <Field.ErrorText mt={1}>{errors.password}</Field.ErrorText>
                )}
                <ValidationMessage field={"password"} />
              </Field.Root>

              <Checkbox.Root
                alignItems="center"
                gap="10px"
                checked={keepSignedIn}
                onCheckedChange={(d) => setKeepSignedIn(d.checked === true)}
                maxW="fit-content"
              >
                <Checkbox.HiddenInput />
                <Checkbox.Control
                  bg="white"
                  borderWidth="2px"
                  borderColor="#cbd5e1"
                  borderRadius="4px"
                  w="22px"
                  h="22px"
                  _checked={{
                    bg: "#221b61",
                    borderColor: "#786fc2",
                    color: "white",
                  }}
                />
                <Checkbox.Label
                  fontFamily={fontInter}
                  fontWeight="500"
                  fontSize="13px"
                  lineHeight="19.5px"
                  color="#475569"
                  paddingTop="1px"
                >
                  Keep me signed in for 30 days
                </Checkbox.Label>
              </Checkbox.Root>

              <Button
                type="submit"
                w="full"
                h="46px"
                borderRadius="10px"
                bg="#221b61"
                borderWidth="1px"
                borderColor="#786fc2"
                boxShadow="0px 1px 3px 0px rgba(218,165,32,0.3)"
                color="white"
                fontFamily={fontPoppins}
                fontWeight="700"
                fontSize="14px"
                lineHeight="21px"
                loading={isPending}
                textTransform="uppercase"
              >
                SIGN IN
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Flex>
    </Flex>
  );
};

function HStackDots() {
  return (
    <Flex align="center" gap="6px" h="6px" minW="44px">
      <Box bg="#a5a4a1" h="6px" flex="1" minW="8px" borderRadius="full" />
      <Box bg="#a5a4a1" boxSize="6px" borderRadius="full" flexShrink={0} />
      <Box bg="#a5a4a1" boxSize="6px" borderRadius="full" flexShrink={0} />
    </Flex>
  );
}

export default Login;
