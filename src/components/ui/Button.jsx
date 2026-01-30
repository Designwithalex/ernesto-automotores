import { Loader2 } from 'lucide-react';

export const Button = ({ children, variant = 'primary', className = '', icon, isLoading, ...props }) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 rounded-input font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-primary text-white hover:bg-primary-hover focus:ring-primary active:bg-primary-active shadow-sm",
    outline: "border-2 border-primary text-primary hover:bg-primary/5 focus:ring-primary",
    ghost: "text-text-muted hover:text-primary hover:bg-gray-100",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {children}
      {icon && <span className="ml-2">{icon}</span>}
    </button>
  );
};