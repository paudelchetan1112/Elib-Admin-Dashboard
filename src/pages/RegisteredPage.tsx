
import { Card, CardContent, CardTitle, CardDescription, CardHeader } from '../components/ui/card'
import { Field, FieldDescription, FieldGroup, FieldLabel } from '../components/ui/field'
import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { motion } from "framer-motion";
import { Link } from 'react-router-dom';

const RegisteredPage = () => {
  return (
    <div className="  min-h-screen bg-gray-50">
      
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <Card className="mx-auto max-w-sm shadow-lg rounded-xl">
          
          <CardHeader className="pb-1 pt-1">
            <CardTitle className="text-lg">Create an account</CardTitle>
            <CardDescription className="text-xs">
              Enter your information below
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-0 pb-3 px-4">
            <form className="space-y-2">
              <FieldGroup className="space-y-1">

                <Field className="space-y-1">
                  <FieldLabel htmlFor="name" className="text-sm">Full Name</FieldLabel>
                  <Input id="name" type="text" placeholder="John Doe" required className="h-8 text-sm" />
                </Field>

                <Field className="space-y-1">
                  <FieldLabel htmlFor="email" className="text-sm">Email</FieldLabel>
                  <Input id="email" type="email" placeholder="m@example.com" required className="h-8 text-sm" />
                </Field>

                <Field className="space-y-1">
                  <FieldLabel htmlFor="password" className="text-sm">Password</FieldLabel>
                  <Input id="password" type="password" required className="h-8 text-sm" />
                  <FieldDescription className="text-xs">
                    Must be at least 8 characters long.
                  </FieldDescription>
                </Field>

                <Field className="space-y-1">
                  <FieldLabel htmlFor="confirm-password" className="text-sm">
                    Confirm Password
                  </FieldLabel>
                  <Input id="confirm-password" type="password" required className="h-8 text-sm" />
                </Field>

                <FieldGroup className="space-y-1">
                  <Field className="space-y-2">
                    <Button type="submit" className="w-full py-1.5 text-sm">
                      Create Account
                    </Button>
                    <Button variant="outline" type="button" className="w-full py-1.5 text-sm">
                      Sign up with Google
                    </Button>
                    <FieldDescription className="text-center text-xs">
                      Already have an account? <Link className="underline" to={'/dashboard/auth/login'}>Sign in</Link>
                    </FieldDescription>
                  </Field>
                </FieldGroup>

              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </motion.div>

    </div>
  );
};

export default RegisteredPage;





