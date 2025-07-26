import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-background">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">XS CLADDING</h1>
            <p className="text-sm text-muted-foreground">PTY LTD</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-foreground">21 Ethel Ave, Brookvale</p>
            <p className="text-sm text-foreground font-medium">0405 131 862</p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl font-bold text-foreground mb-6">
            Professional Wall Cladding Solutions
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Specialising in Colorbond, Zinc, Copper, and Aluminium Cladding installations. 
            Complete project teams from 2 to 15 professionals with full site and office management.
          </p>
          <div className="relative h-64 rounded-lg overflow-hidden mb-8">
            <img 
              src="/lovable-uploads/80a87b63-d34b-4cc1-a152-694773d4e2bc.png" 
              alt="Modern commercial building with professional cladding installation"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-muted">
        <div className="container mx-auto">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">Our Cladding Systems</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              'Standing Seam Panels',
              'Interlocking Panels', 
              'Cassette Panels',
              'Flat Lock Panels',
              'Standard Colorbond Installations',
              'Custom Fit Outs'
            ].map((service, index) => (
              <Card key={index} className="border-border">
                <CardContent className="p-6">
                   <div className="h-32 rounded mb-4 overflow-hidden">
                     <img 
                        src={[
                          "/lovable-uploads/e95c5c6b-7849-4872-bff6-5e6e6180f718.png",
                          "/lovable-uploads/eccb47f4-6666-4f06-b9c4-2113843598ec.png",
                          "/lovable-uploads/80a87b63-d34b-4cc1-a152-694773d4e2bc.png",
                          "/lovable-uploads/3bfb7889-f536-41b3-8efe-9ee5a91d9bd8.png",
                          "/lovable-uploads/ea21a610-b6bb-47a5-9c14-9cd978932b6c.png",
                          "/lovable-uploads/55c81099-9b31-4e3c-8e69-c9a459406476.png"
                        ][index] || "/lovable-uploads/e95c5c6b-7849-4872-bff6-5e6e6180f718.png"}
                       alt={`${service} cladding example`}
                       className="w-full h-full object-cover"
                     />
                   </div>
                  <h4 className="text-lg font-semibold text-foreground">{service}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-foreground mb-6">Complete Project Teams</h3>
              <p className="text-muted-foreground mb-4">
                When you hire XS Cladding, you get a complete solution. Our teams range from 2 to 15 
                professionals depending on your project requirements.
              </p>
              <p className="text-muted-foreground mb-6">
                Every project includes dedicated site management, back-end office support, and 
                experienced installation teams working on competitive price work contracts.
              </p>
              <Button className="bg-primary text-primary-foreground hover:bg-secondary">
                Get Quote
              </Button>
            </div>
            <div className="h-80 rounded-lg overflow-hidden">
              <img 
                src="/lovable-uploads/e95c5c6b-7849-4872-bff6-5e6e6180f718.png"
                alt="Detailed view of professional cladding installation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Materials Section */}
      <section className="py-16 px-4 bg-muted">
        <div className="container mx-auto text-center">
          <h3 className="text-3xl font-bold text-foreground mb-12">Premium Materials</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {['Colorbond', 'Zinc', 'Copper', 'Aluminium'].map((material, index) => (
              <div key={index} className="text-center">
                <div className="bg-metallic h-24 w-24 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <p className="text-background text-sm">{material}</p>
                </div>
                <h4 className="text-lg font-semibold text-foreground">{material}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8 px-4">
        <div className="container mx-auto text-center">
          <h4 className="text-xl font-bold mb-4">XS CLADDING PTY LTD</h4>
          <p className="mb-2">21 Ethel Ave, Brookvale</p>
          <p className="mb-2">Phone/WhatsApp: 0405 131 862</p>
          <p className="text-sm opacity-80 mt-6">Professional cladding installation services</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
