export default function BrandStory() {
    return (
        <section className="container py-16 md:py-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tighter mb-6">Crafting Excellence Since 2020</h2>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                        At NextShop, we believe that technology should enhance your life, not complicate it.
                        Our mission is to provide premium quality electronics that combine seamless functionality
                        with stunning aesthetics.
                    </p>
                    <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                        What started as a small garage project has grown into a global community of tech enthusiasts
                        who demand the best. We are committed to sustainability, innovation, and customer satisfaction.
                    </p>

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h4 className="text-4xl font-bold text-primary mb-2">50k+</h4>
                            <p className="text-sm text-muted-foreground">Happy Customers</p>
                        </div>
                        <div>
                            <h4 className="text-4xl font-bold text-primary mb-2">100+</h4>
                            <p className="text-sm text-muted-foreground">Countries Served</p>
                        </div>
                    </div>
                </div>

                <div className="relative border-l-2 border-muted pl-8 ml-4 lg:ml-0 space-y-12">
                    {[
                        { year: "2020", title: "The Beginning", desc: "Launched our first product, the NextShop Signature Headphones." },
                        { year: "2022", title: "Global Expansion", desc: "Opened warehouses in Europe and Asia to serve a global audience." },
                        { year: "2024", title: "Sustainability Pledge", desc: "Committed to 100% carbon neutral shipping and eco-friendly packaging." },
                    ].map((item, i) => (
                        <div key={i} className="relative">
                            <span className="absolute -left-[41px] top-0 h-5 w-5 rounded-full border-4 border-background bg-primary" />
                            <span className="text-sm font-bold text-primary mb-1 block">{item.year}</span>
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <p className="text-muted-foreground">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
