// Pseudocode for a custom hook
const useAuth = () => {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      // Optionally, decode the token to get user info
      setUser({ token });
    }
  }, []);
  return { user };
};
