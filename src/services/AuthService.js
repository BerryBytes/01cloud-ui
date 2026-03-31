class AuthGaurd {
	token = localStorage.getItem('token')

	isAuthenticated(){
		if(this.token)return true
		return false
	}
}

export default new AuthGaurd();