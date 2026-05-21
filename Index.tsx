import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Leaf, Sparkles, Shield, Heart, Recycle, ArrowRight, Star, Quote, Check, MessageCircle } from "lucide-react";
import Layout from "@/components/layout/Layout";
import CategoryCard from "@/components/CategoryCard";
import CustomerReviews from "@/components/CustomerReviews";
import { categories, allProducts } from "@/data/products";
import PaymentModal from "@/components/PaymentModal";
import RatingDisplay from "@/components/RatingDisplay";


// Product images
import ownerFamily from "@/assets/owner-family.jpg";
import heroBg from "@/assets/hero-bg.jpg";

// Best seller products
const biotinProduct = allProducts.find(p => p.name.includes("Biotin"));
const danthapalaProduct = allProducts.find(p => p.name.includes("Danthapala") && p.category === "hair-care");
const njavaraProduct = allProducts.find(p => p.name.includes("Njavara Face & Body"));
const features = [
  {
    icon: Leaf,
    title: "100% Natural & Homemade",
    description: "Every product is handcrafted with pure, natural ingredients sourced responsibly.",
  },
  {
    icon: Sparkles,
    title: "No Harmful Chemicals",
    description: "Free from parabens, sulfates, artificial fragrances, and synthetic preservatives.",
  },
  {
    icon: Shield,
    title: "Skin-friendly & Safe",
    description: "Gentle formulations suitable for all skin types, including sensitive skin.",
  },
  {
    icon: Heart,
    title: "Cruelty-Free Products",
    description: "We never test on animals. Our products are 100% cruelty-free.",
  },
  {
    icon: Recycle,
    title: "Eco-conscious Practices",
    description: "Sustainable packaging and environmentally responsible production.",
  },
];

const Index = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Blur and Overlay */}
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Kiyara Organics - Owner with products"
            className="w-full h-full object-cover blur-[0.5px]"
          />
          {/* Warm earthy overlay with minimal dark transparency for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-amber-900/50 via-amber-800/40 to-amber-700/30" />
          <div className="absolute inset-0 bg-background/20" />
        </div>

        <div className="container-custom relative z-10 py-20">
          <div className="max-w-2xl text-center mx-auto">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/20 backdrop-blur-sm border border-primary-foreground/20 mb-8 animate-fade-in">
              <Leaf className="w-4 h-4 text-primary-foreground" />
              <span className="text-sm font-medium text-primary-foreground">Women-Led | Homemade | Traditional</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-4 animate-fade-in-up">
              Kiyara Organics
            </h1>
            
            {/* Tagline */}
            <p className="text-xl md:text-2xl text-primary-foreground/90 font-medium mb-4 animate-fade-in-up animation-delay-100">
              Homemade Herbal Care, Crafted with Love & Tradition
            </p>

            {/* Subtext */}
            <p className="text-lg text-primary-foreground/80 leading-relaxed mb-10 animate-fade-in-up animation-delay-200">
              From our family to your home.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-300">
              <Button variant="hero" size="xl" asChild>
                <Link to="/products" className="gap-2">
                  Shop Now
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
              <Button 
                variant="hero-outline" 
                size="xl" 
                asChild
                className="bg-green-600 hover:bg-green-700 border-green-600 text-white"
              >
                <a 
                  href="https://wa.me/+919656427731?text=Hello%20I%20am%20interested%20in%20Kiyara%20Organics%20products" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center justify-center gap-8 mt-12 animate-fade-in-up animation-delay-400">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
                <span className="ml-2 text-sm text-primary-foreground/80">500+ Happy Families</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category Section */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Explore Our Range</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Shop by Category
            </h2>
            <p className="text-muted-foreground">
              Discover our curated collection of organic beauty and wellness products, crafted with nature's finest ingredients.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category, index) => (
              <div
                key={category.id}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CategoryCard category={category} />
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="outline" size="lg" asChild>
              <Link to="/products" className="gap-2">
                View All Products
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">🌟 Most Loved by Our Customers ❤️</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Kiyara Best Sellers
            </h2>
            <p className="text-muted-foreground">
              Traditional remedies trusted by families across India.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Biotin Powder */}
            {biotinProduct && (
              <div className="bg-card rounded-3xl p-6 md:p-8 shadow-card border border-border/50">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-1/3">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-sage-light">
                      <img 
                        src={biotinProduct.image} 
                        alt={biotinProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                      🟢 Best Seller
                    </div>
                    <Link to={`/products/${biotinProduct.id}`}>
                      <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-2 hover:text-primary transition-colors">
                        {biotinProduct.name}
                      </h3>
                    </Link>
                    <RatingDisplay productId={biotinProduct.id} size="md" className="mb-2" />
                    <p className="text-lg font-semibold text-primary mb-3">
                      {biotinProduct.size} – ₹{biotinProduct.price}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      ✨ Nature's Nutrition for Strong Hair & Overall Wellness
                    </p>
                    <p className="text-sm text-foreground mb-4">
                      100% natural blend of nuts, seeds, and dry fruits for hair growth, strength, and nourishment.
                    </p>
                    
                    {/* Ingredients */}
                    <div className="mb-4">
                      <p className="text-xs font-semibold text-foreground mb-2">🌰 Powerful Natural Ingredients:</p>
                      <div className="flex flex-wrap gap-1.5">
                        {["Almonds", "Cashewnuts", "Walnuts", "Pista", "Peanuts", "Chickpeas", "Lotus Seeds", "Sunflower Seeds", "Pumpkin Seeds", "Chia Seeds", "Flax Seeds", "Dry Fruits"].map((item) => (
                          <span key={item} className="text-xs px-2 py-0.5 rounded-full bg-sage-light text-foreground">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {["Healthy hair growth", "Strengthens roots", "No chemicals", "Nutrient-Rich"].map((benefit) => (
                        <div key={benefit} className="flex items-center gap-1.5 text-xs text-foreground">
                          <Check className="w-3 h-3 text-primary flex-shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Trust Badge */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {["Homemade", "Natural", "Chemical-Free"].map((badge) => (
                        <span key={badge} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                          {badge}
                        </span>
                      ))}
                    </div>

                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white gap-2"
                      asChild
                    >
                      <a 
                        href={`https://wa.me/+919656427731?text=Hi, I want to order ${biotinProduct.name} (${biotinProduct.size}) - ₹${biotinProduct.price}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Chat on WhatsApp to Order
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Danthapala Oil */}
            {danthapalaProduct && (
              <div className="bg-card rounded-3xl p-6 md:p-8 shadow-card border border-border/50">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-1/3">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-sage-light">
                      <img 
                        src={danthapalaProduct.image} 
                        alt={danthapalaProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                      🟢 Best Seller
                    </div>
                    <Link to={`/products/${danthapalaProduct.id}`}>
                      <h3 className="font-heading text-xl md:text-2xl font-bold text-foreground mb-2 hover:text-primary transition-colors">
                        Kiyara {danthapalaProduct.name}
                      </h3>
                    </Link>
                    <RatingDisplay productId={danthapalaProduct.id} size="md" className="mb-2" />
                    <p className="text-lg font-semibold text-primary mb-3">
                      {danthapalaProduct.size} – ₹{danthapalaProduct.price}
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      🌿 Ayurvedic Care for Scalp & Skin Health
                    </p>
                    
                    {/* Special Highlight */}
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4">
                      <p className="text-sm font-semibold text-amber-800">
                        🔥 Highly Beneficial For:
                      </p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {["Remedy for Psoriasis", "Heavy dandruff & flakes", "Helps to control Eczema", "Skin allergy", "Fungal infection", "Persistent itching", "Scalp irritation"].map((item) => (
                          <span key={item} className="text-xs px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-medium">
                            {item}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-amber-700 mt-2 font-medium">
                        ✅ Suitable for all ages
                      </p>
                    </div>

                    {/* Benefits */}
                    <div className="grid grid-cols-2 gap-2 mb-4">
                      {["Supports psoriasis-prone skin", "Calms scalp irritation", "Reduces dryness & flakes", "No harsh chemicals"].map((benefit) => (
                        <div key={benefit} className="flex items-center gap-1.5 text-xs text-foreground">
                          <Check className="w-3 h-3 text-primary flex-shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Trust Badge */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {["Herbal", "Homemade", "Ayurvedic"].map((badge) => (
                        <span key={badge} className="text-xs px-2 py-1 rounded-full bg-primary/10 text-primary font-medium">
                          {badge}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs text-muted-foreground italic mb-4">
                      ⚠️ Results may vary based on skin type. Regular use recommended.
                    </p>

                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white gap-2"
                      asChild
                    >
                      <a 
                        href={`https://wa.me/+919656427731?text=Hi, I want to order Kiyara ${danthapalaProduct.name} (${danthapalaProduct.size}) - ₹${danthapalaProduct.price}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Chat on WhatsApp to Order
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Njavara Face & Body Powder */}
            {njavaraProduct && (
              <div className="bg-card rounded-3xl p-6 shadow-card border border-border/50">
                <div className="flex flex-col gap-4">
                  <div className="w-full">
                    <div className="aspect-square rounded-2xl overflow-hidden bg-sage-light">
                      <img 
                        src={njavaraProduct.image} 
                        alt={njavaraProduct.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-3">
                      🟢 Best Seller
                    </div>
                    <Link to={`/products/${njavaraProduct.id}`}>
                      <h3 className="font-heading text-lg font-bold text-foreground mb-2 hover:text-primary transition-colors">
                        {njavaraProduct.name}
                      </h3>
                    </Link>
                    <RatingDisplay productId={njavaraProduct.id} size="md" className="mb-2" />
                    <p className="text-base font-semibold text-primary mb-2">
                      {njavaraProduct.size} – ₹{njavaraProduct.price}
                    </p>
                    {/* Key Ingredients */}
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-foreground mb-2">🌿 Key Herbal Ingredients:</p>
                      <div className="flex flex-wrap gap-1">
                        {["Manjishta", "Liquorice", "Sandalwood", "Red Sandalwood", "Gram Flour", "Green Gram", "Njavara Rice", "Kolarakku"].map((item) => (
                          <span key={item} className="text-xs px-2 py-0.5 rounded-full bg-sage-light text-foreground">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="grid grid-cols-1 gap-1.5 mb-3">
                      {["For radiant skin", "Natural exfoliation", "Deep nourishment"].map((benefit) => (
                        <div key={benefit} className="flex items-center gap-1.5 text-xs text-foreground">
                          <Check className="w-3 h-3 text-primary flex-shrink-0" />
                          <span>{benefit}</span>
                        </div>
                      ))}
                    </div>

                    {/* Trust Badge */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {["Natural", "Herbal", "Ayurvedic"].map((badge) => (
                        <span key={badge} className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                          {badge}
                        </span>
                      ))}
                    </div>

                    <Button 
                      className="w-full bg-green-600 hover:bg-green-700 text-white gap-2"
                      size="sm"
                      asChild
                    >
                      <a 
                        href={`https://wa.me/+919656427731?text=Hi, I want to order ${njavaraProduct.name} (${njavaraProduct.size}) - ₹${njavaraProduct.price}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Order on WhatsApp
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* New Launches Section */}
      <section className="section-padding bg-secondary/20">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">✨ Just Arrived</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              New Launches by Kiyara
            </h2>
            <p className="text-muted-foreground">
              Experience the purity of nature with our latest herbal and lifestyle essentials.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {allProducts.filter(p => p.isNewLaunch).map((product, index) => (
              <div
                key={product.id}
                className="group bg-card rounded-2xl overflow-hidden shadow-card border border-border/50 hover:shadow-elevated hover:-translate-y-2 transition-all duration-500 animate-fade-in-up"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                {/* Image with New Launch Badge */}
                <div className="relative aspect-square bg-sage-light overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-gold text-primary-foreground text-xs font-bold shadow-lg">
                      🆕 New Launch
                    </span>
                  </div>
                  {/* Hover Overlay with Quick Details */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                    <p className="text-white text-sm leading-relaxed">
                      {product.description}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <Link to={`/products/${product.id}`}>
                    <h3 className="font-heading text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <RatingDisplay productId={product.id} className="mb-2" />
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-heading text-xl font-bold text-primary">
                      ₹{product.price}
                    </span>
                    {product.size && (
                      <span className="text-xs px-2 py-1 rounded-full bg-sage-light text-foreground">
                        {product.size}
                      </span>
                    )}
                  </div>
                  <Button 
                    className="w-full bg-green-600 hover:bg-green-700 text-white gap-2"
                    asChild
                  >
                    <a 
                      href={`https://wa.me/+919656427731?text=Hi, I want to order ${product.name} - ₹${product.price}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Shop Now
                    </a>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">Our Promise</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
              Why Choose Kiyara Organics?
            </h2>
            <p className="text-muted-foreground">
              We believe in the power of nature to nourish and heal. Every product tells a story of purity and tradition.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="group p-6 bg-card rounded-2xl border border-border/50 text-center hover:shadow-card hover:-translate-y-1 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-sage-light flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <feature.icon className="w-6 h-6 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Promise Section */}
      <section className="section-padding bg-primary text-primary-foreground relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-olive/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />

        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <Quote className="w-12 h-12 mx-auto mb-8 text-gold opacity-50" />
            <p className="font-heading text-2xl md:text-3xl leading-relaxed italic mb-8">
              At Kiyara Organics, we believe beauty begins with purity. Every product is handmade using carefully selected natural ingredients to give you safe, effective, and honest care.
            </p>
            <div className="flex items-center justify-center gap-3">
              <div className="w-16 h-0.5 bg-gold/50" />
              <Leaf className="w-6 h-6 text-gold" />
              <div className="w-16 h-0.5 bg-gold/50" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Transparency Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-primary font-medium text-sm uppercase tracking-wider">Trust & Transparency</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-3 mb-6">
                Made with Care, Delivered with Love
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                We take pride in our small-batch production, ensuring every product meets our high standards of quality and purity. From sourcing ingredients to packaging, every step is done with mindfulness and care.
              </p>

              <div className="space-y-4">
                {[
                  "Handmade with care in small batches",
                  "Honest, natural ingredients you can trust",
                  "Traditional recipes passed through generations",
                  "Customer-first approach in everything we do",
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-sage-light flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-3 h-3 text-primary" />
                    </div>
                    <span className="text-foreground">{item}</span>
                  </div>
                ))}
              </div>

              <Button variant="hero" size="lg" className="mt-8" asChild>
                <Link to="/about">Learn Our Story</Link>
              </Button>
            </div>

            <div className="relative">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden shadow-elevated">
                <img
                  src={ownerFamily}
                  alt="Kiyara Organics - Owner and Family"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl shadow-card border border-border/50">
                <p className="font-heading text-3xl font-bold text-primary">4+</p>
                <p className="text-sm text-muted-foreground">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-cream">
        <div className="container-custom text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Experience Natural Beauty?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Join thousands of happy customers who have made the switch to pure, organic skincare.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl" asChild>
              <Link to="/products">Explore Products</Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <CustomerReviews />
    </Layout>

  );
};

export default Index;
