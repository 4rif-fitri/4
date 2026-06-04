let Index = {
	name:"Index",
	methods:{
		toCasual(){
			this.$router.push({name:"Quiz",params:{mode:"casual"}})
		},
		toExpert(){
			this.$router.push({ name: "Quiz", params: { mode: "expert" } })
		},
		toLeaderbord() {
			this.$router.push({ name: "leaderboard", params: { mode: "casual" } })
		}
	},
	mounted(){

	},
	template:`
		<div class="card">
		<div class="card-header">
			<h1>🧠 Quizz</h1>
		</div>
		<div class="card-body">
			<button @click="toCasual" class="my-1 btn btn-success w-100">
				Mode Casual <br>
				10 questions
			</button>
			<button @click="toExpert" class="my-1 btn btn-danger w-100">
				Mode Expert<br>
				20 questions
			</button>
			<button @click="toLeaderbord" class="my-1 btn btn-primary w-100">
				Leaderboard
			</button>
		</div>
	</div>

	`
}
export default Index