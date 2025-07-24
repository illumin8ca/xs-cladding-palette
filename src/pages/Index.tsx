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
          <div className="bg-muted h-64 rounded-lg flex items-center justify-center mb-8">
            <p className="text-muted-foreground">Your hero image here</p>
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
                  <div className="bg-accent h-32 rounded mb-4 flex items-center justify-center">
                    <p className="text-muted-foreground text-sm">Service image</p>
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
            <div className="bg-muted h-80 rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Team photo placeholder</p>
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
