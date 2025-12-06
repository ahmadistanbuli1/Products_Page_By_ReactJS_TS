interface IProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  width?: "w-full" | "w-fit";
}

const Button = ({ children, className, width = "w-fit", ...rest }: IProps) => {
  return (
    <button
      className={`${className} ${width} p-2 flex-1 text-white font-bold rounded-sm cursor-pointer transition-all`}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;
