/*====================================
  SIAK TEGAL PARTICLE ENGINE
====================================*/

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let particles = [];

function resizeCanvas(){

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

}

window.addEventListener("resize",resizeCanvas);

resizeCanvas();

class Particle{

    constructor(){

        this.reset();

    }

    reset(){

        this.x=Math.random()*canvas.width;

        this.y=Math.random()*canvas.height;

        this.radius=Math.random()*3+1;

        this.speedX=(Math.random()-0.5)*0.5;

        this.speedY=(Math.random()-0.5)*0.5;

        this.opacity=Math.random()*0.6+0.2;

    }

    update(){

        this.x+=this.speedX;

        this.y+=this.speedY;

        if(this.x<0||this.x>canvas.width||this.y<0||this.y>canvas.height){

            this.reset();

        }

    }

    draw(){

        ctx.beginPath();

        ctx.arc(this.x,this.y,this.radius,0,Math.PI*2);

        ctx.fillStyle=`rgba(255,255,255,${this.opacity})`;

        ctx.fill();

    }

}

function createParticles(){

    particles=[];

    for(let i=0;i<120;i++){

        particles.push(new Particle());

    }

}

createParticles();

function connectParticles(){

    for(let a=0;a<particles.length;a++){

        for(let b=a;b<particles.length;b++){

            let dx=particles[a].x-particles[b].x;

            let dy=particles[a].y-particles[b].y;

            let dist=Math.sqrt(dx*dx+dy*dy);

            if(dist<130){

                ctx.beginPath();

                ctx.strokeStyle=`rgba(255,255,255,${0.08-(dist/1800)})`;

                ctx.lineWidth=1;

                ctx.moveTo(particles[a].x,particles[a].y);

                ctx.lineTo(particles[b].x,particles[b].y);

                ctx.stroke();

            }

        }

    }

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        p.update();

        p.draw();

    });

    connectParticles();

    requestAnimationFrame(animate);

}

animate();