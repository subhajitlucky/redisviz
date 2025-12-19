import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sun, Moon, Database, Menu, X } from 'lucide-react';
import { useTheme } from '@/hooks/use-theme';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();
    const [isOpen, setIsOpen] = React.useState(false);

    const navLinks = [
        { name: 'Architecture', path: '/architecture' },
        { name: 'Data Structures', path: '/data-structures' },
        { name: 'Execution', path: '/execution' },
        { name: 'Memory', path: '/memory' },
        { name: 'Persistence', path: '/persistence' },
    ];

    const advancedLinks = [
        { name: 'Replication', path: '/replication' },
        { name: 'Sentinel', path: '/sentinel' },
        { name: 'Cluster', path: '/cluster' },
        { name: 'Performance', path: '/performance' },
        { name: 'Use Cases', path: '/use-cases' },
    ];

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto max-w-7xl px-6 md:px-8 flex h-16 items-center justify-between">
                <div className="flex items-center gap-2">
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-redis p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
                            <Database className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-foreground">
                            Redis<span className="text-redis">Viz</span>
                        </span>
                    </Link>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-redis",
                                location.pathname === link.path
                                    ? "text-redis"
                                    : "text-muted-foreground"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="text-sm font-medium text-muted-foreground hover:text-redis p-0 h-auto">
                                Advanced
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                            {advancedLinks.map((link) => (
                                <DropdownMenuItem key={link.path} asChild>
                                    <Link
                                        to={link.path}
                                        className={cn(
                                            "w-full cursor-pointer",
                                            location.pathname === link.path ? "text-redis font-bold" : ""
                                        )}
                                    >
                                        {link.name}
                                    </Link>
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="rounded-full"
                    >
                        {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                        <span className="sr-only">Toggle theme</span>
                    </Button>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="rounded-full"
                    >
                        {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setIsOpen(!isOpen)}
                        className="rounded-full"
                    >
                        {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="md:hidden border-t bg-background px-4 py-4 space-y-2">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                                "block py-2 text-base font-medium",
                                location.pathname === link.path
                                    ? "text-redis"
                                    : "text-muted-foreground"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="pt-2 pb-1 text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Advanced</div>
                    {advancedLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className={cn(
                                "block py-2 text-base font-medium pl-4",
                                location.pathname === link.path
                                    ? "text-redis"
                                    : "text-muted-foreground"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
