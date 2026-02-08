from flask import Flask, render_template, request, redirect, url_for, session

app = Flask(__name__)
app.secret_key = "chave_secreta"

USUARIO_CORRETO = "Xuxu"
SENHA_CORRETA = "150225"

# ================= LOGIN =================
@app.route("/", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        usuario = request.form["usuario"]
        senha = request.form["senha"]

        if usuario == USUARIO_CORRETO and senha == SENHA_CORRETA:
            session["logado"] = True
            return redirect(url_for("quiz_intro"))
        else:
            return render_template("login.html", erro="Usuário ou senha inválidos")

    return render_template("login.html")


def proteger():
    return session.get("logado")


# ================= INTRO QUIZ =================
@app.route("/quiz")
def quiz_intro():
    if not proteger():
        return redirect(url_for("login"))
    return render_template("quiz_intro.html")


# ================= ERRO =================
@app.route("/erro")
def erro():
    return render_template("erro.html")


# ================= PERGUNTAS =================
@app.route("/quiz/1", methods=["GET", "POST"])
def quiz1():
    if request.method == "POST":
        if request.form["resposta"] == "Escola":
            return redirect(url_for("quiz2"))
        return redirect(url_for("erro"))
    return render_template("quiz1.html")


@app.route("/quiz/2", methods=["GET", "POST"])
def quiz2():
    if request.method == "POST":
        if request.form["resposta"] == "Shopping":
            return redirect(url_for("quiz3"))
        return redirect(url_for("erro"))
    return render_template("quiz2.html")


@app.route("/quiz/3", methods=["GET", "POST"])
def quiz3():
    if request.method == "POST":
        if request.form["resposta"] == "Neném":
            return redirect(url_for("quiz4"))
        return redirect(url_for("erro"))
    return render_template("quiz3.html")


@app.route("/quiz/4", methods=["GET", "POST"])
def quiz4():
    if request.method == "POST":
        if request.form["resposta"] == "Você":
            return redirect(url_for("quiz5"))
        return redirect(url_for("erro"))
    return render_template("quiz4.html")


@app.route("/quiz/5", methods=["GET", "POST"])
def quiz5():
    if request.method == "POST":
        if request.form["resposta"] == "Thalyson":
            return redirect(url_for("quiz6"))
        return redirect(url_for("erro"))
    return render_template("quiz5.html")

@app.route("/quiz/6", methods=["GET", "POST"])
def quiz6():
    if request.method == "POST":
        if request.form["resposta"] == "Preto":
            return redirect(url_for("quiz7"))
        return redirect(url_for("erro"))
    return render_template("quiz6.html")

@app.route("/quiz/7", methods=["GET", "POST"])
def quiz7():
    if request.method == "POST":
        if request.form["resposta"] == "Tudoisso":
            return redirect(url_for("quiz8"))
        return redirect(url_for("erro"))
    return render_template("quiz7.html")

@app.route("/quiz/8", methods=["GET", "POST"])
def quiz8():
    if request.method == "POST":
        if request.form["resposta"] == "Cyberpunk":
            return redirect(url_for("quiz9"))
        return redirect(url_for("erro"))
    return render_template("quiz8.html")

@app.route("/quiz/9", methods=["GET", "POST"])
def quiz9():
    if request.method == "POST":
        if request.form["resposta"] == "Juntos":
            return redirect(url_for("quiz10"))
        return redirect(url_for("erro"))
    return render_template("quiz9.html")

@app.route("/quiz/10", methods=["GET", "POST"])
def quiz10():
    if request.method == "POST":
        if request.form["resposta"] == "Thalys":
            session["finalizou"] = True
            return redirect(url_for("index"))
        return redirect(url_for("erro"))
    return render_template("quiz10.html")

@app.route("/index")
def index():
    if not session.get("finalizou"):
        return redirect(url_for("login"))
    return render_template("index.html")

@app.route("/vitoria")
def vitoria():
    return render_template("vitoria.html")

@app.route("/logout")
def logout():
    session.clear()
    return redirect(url_for("login"))




if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)

