import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { menuItems } from "@/data/menu";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  const popularItems = menuItems.filter((item) => item.popular).slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 to-background pt-24 pb-32">
        <div className="container px-4 md:px-8 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80 w-max">
              🔥 Best Fast Food in Town
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground">
              Taste the <span className="text-primary">Magic</span> in Every Bite.
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              Fresh ingredients, mouth-watering recipes, and lightning-fast delivery. Your favorite cravings are just a click away.
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <Button asChild size="lg" className="rounded-full shadow-lg">
                <Link to="/menu">
                  Explore Menu <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full">
                Learn More
              </Button>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative hidden md:block"
          >
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl -z-10 transform scale-110"></div>
            <img 
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=80" 
              alt="Delicious Burger" 
              className="w-full h-auto object-cover rounded-3xl shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500"
            />
          </motion.div>
        </div>
      </section>

      {/* Popular Items Section */}
      <section className="py-24 container px-4 md:px-8">
        <div className="flex flex-col items-center text-center mb-16 gap-4">
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}
            className="text-4xl font-bold tracking-tight"
          >
            Our Most <span className="text-primary">Popular</span> Items
          </motion.h2>
          <motion.p 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl text-lg"
          >
            Check out what our customers are loving the most. Handpicked favorites just for you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {popularItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 border-border/50">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-sm p-2 rounded-full">
                    <Star className="text-yellow-500 fill-yellow-500 w-5 h-5" />
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="text-sm text-primary font-semibold mb-1">{item.category}</p>
                      <h3 className="text-2xl font-bold">{item.name}</h3>
                    </div>
                    <span className="text-xl font-bold">${item.price}</span>
                  </div>
                  <p className="text-muted-foreground line-clamp-2 mt-2">{item.description}</p>
                  <Button className="w-full mt-6 rounded-full group-hover:bg-primary/90">
                    Add to Order
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button asChild variant="outline" size="lg" className="rounded-full border-primary text-primary hover:bg-primary/10">
            <Link to="/menu">View Full Menu</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
