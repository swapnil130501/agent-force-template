import { Link } from "react-router-dom"
import { Container } from "./container"
import { Logo } from "./logo"

export const Navbar = () => {
    const navlinks = [
        { title: "Features", href: "/features" },
        { title: "Products", href: "/products" },
        { title: "Socials", href: "/socials" },
        { title: "Pricing", href: "/pricing" },
    ]

    return (
        <div className="border-b border-neutral-200 dark:border-neutral-800">
            <Container className="flex items-center justify-between py-4">
                <Logo />
                <div className="flex items-center gap-4">
                    {navlinks.map((items, index) => (
                        <Link key={index} href={items.href} className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">
                            {items.title}
                        </Link>
                    ))}
                </div>
                <div className="flex items-center gap-4">
                    <Link href='/login' className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">Login</Link>
                    <Link href='/signin' className="text-sm text-neutral-600 dark:text-neutral-400 font-medium">Signin</Link>
                </div>
            </Container>
        </div>
    )
}
