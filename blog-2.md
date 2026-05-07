2. How Pick and Omit help reduce code duplication?
In TypeScript sometimes we need only some properties from a large interface. Writing new interfaces again and again creates deplicate code.
Pick and Omit helps solve this problem.

code Example:
interface User{
    id: number;
    name: string;
    password: string;
} 

Pick selects some properties from an interface.

code Example: 
type PublicUser = Pick<User, "id" | "name">;

Now PublicUser contains only selected properties.

Omit removes properties from an interface.

code example:
type ProtactedUser = Omit<User, "password">;

Now ProtactedUser has all properties except pssword.

These utility types help keep code DRY because we do not need to write similar interface many times.