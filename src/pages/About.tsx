import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="container px-4 md:px-8 py-20 min-h-screen">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
        >
          Our <span className="text-primary">Story</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-muted-foreground mb-12 leading-relaxed"
        >
          Founded in 2026, CraveBite started with a simple mission: to deliver high-quality, delicious fast food without compromising on fresh ingredients or flavor. What began as a small family food truck has grown into a community favorite.
        </motion.p>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center mt-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden shadow-2xl"
        >
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80" 
            alt="Restaurant Interior" 
            className="w-full h-[400px] object-cover"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-3xl font-bold">Quality Ingredients, Every Time</h2>
          <p className="text-muted-foreground text-lg">
            We source our produce locally whenever possible. Our chefs wake up early every morning to prep fresh vegetables, hand-form our signature burger patties, and bake our buns to golden perfection.
          </p>
          <p className="text-muted-foreground text-lg">
            We believe that fast food doesn't have to mean junk food. It can be a culinary experience that leaves you satisfied and ready to conquer the day.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
