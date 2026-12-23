const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark focus-visible:outline-brand',
  accent: 'bg-medium text-ink hover:bg-[#ffb829] focus-visible:outline-white',
  secondary: 'bg-page text-ink hover:bg-line focus-visible:outline-brand',
  danger: 'bg-danger text-white hover:bg-[#9c1523] focus-visible:outline-danger',
}

function Button({ variant = 'primary', type = 'button', className = '', ...props }) {
  return (
    <button
      type={type}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}

export default Button
