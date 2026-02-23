interface UserRegisterPayload {
  username: string
  password: string
  name: string
}

interface UserRegisterResponse {
  data: {
    username: string
    name: string
  }
}

export const userRegister = async ({
  username,
  password,
  name,
}: UserRegisterPayload) => {
  const response = await fetch(`${import.meta.env.VITE_API_PATH}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ username, password, name }),
  })

  const responseJson = await response.json()

  if (!response.ok) {
    throw new Error(responseJson.errors || 'Registration failed!')
  }

  return responseJson as UserRegisterResponse
}
