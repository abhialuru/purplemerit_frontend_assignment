interface PropTypes {
  onAuth: () => void;
}

function Navbar({ onAuth }: PropTypes) {
  return (
    <nav className="flex justify-between items-center py-4 px-6 bg-[#F5F5F5]">
      <div className="w-28 h-6 bg-[#BFBFBF]" />
      <ul className="text-sm flex gap-8">
        <li>Nav 1</li>
        <li>Nav 2</li>
        <li>Nav 3</li>
        <li>Nav 4</li>
      </ul>
      <div className="flex gap-8 items-center">
        <button onClick={onAuth} className="text-sm cursor-pointer">
          Sign In
        </button>
        <button
          onClick={onAuth}
          className="bg-[#1E1E1E] rounded-sm px-4 py-2 text-white cursor-pointer"
        >
          Join as a Creater
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
