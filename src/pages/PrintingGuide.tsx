import React from 'react';
import { Printer, FileText, Scissors } from 'lucide-react';

const PrintingGuide: React.FC = () => {
  return (
    <div className="bg-boho-bg">
      <section className="py-20 px-4 sm:px-6 lg:px-8 text-center bg-stone-100">
        <h1 className="text-4xl lg:text-5xl font-bold mb-4 font-serif">Your Guide to <span className="text-boho-primary">Perfect Prints</span></h1>
        <p className="text-boho-text text-lg max-w-2xl mx-auto">Follow these simple steps to ensure your digital journals print beautifully every time.</p>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto prose lg:prose-xl prose-h2:font-serif prose-h2:text-boho-text prose-h3:font-serif prose-h3:text-boho-text text-boho-text/90">
          <h2>Step 1: Gather Your Supplies</h2>
          <p>Before you begin, make sure you have everything you need for a smooth printing process.</p>
          <div className="grid md:grid-cols-3 gap-8 my-8 not-prose">
            <div className="text-center bg-white p-6 rounded-xl shadow-lg">
              <Printer className="w-12 h-12 text-boho-secondary mx-auto mb-4" />
              <h3 className="text-lg font-bold">A Printer</h3>
              <p className="text-sm">An inkjet printer is recommended for the best color vibrancy.</p>
            </div>
            <div className="text-center bg-white p-6 rounded-xl shadow-lg">
              <FileText className="w-12 h-12 text-boho-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold">Quality Paper</h3>
              <p className="text-sm">We suggest 24-32lb (90-120gsm) matte paper.</p>
            </div>
            <div className="text-center bg-white p-6 rounded-xl shadow-lg">
              <Scissors className="w-12 h-12 text-boho-accent mx-auto mb-4" />
              <h3 className="text-lg font-bold">Cutting Tools</h3>
              <p className="text-sm">Scissors or a paper trimmer for crisp edges.</p>
            </div>
          </div>

          <h2>Step 2: Choose the Right Paper</h2>
          <p>The paper you choose has a big impact on the final look and feel of your journal. Here are our recommendations:</p>
          <ul>
            <li><strong>For Journal Pages:</strong> A bright white, matte paper with a weight of 24lb to 32lb (90gsm to 120gsm) is ideal. It's sturdy enough to hold up to glue and ink but not too thick to fold easily.</li>
            <li><strong>For Covers & Tags:</strong> A heavier cardstock, around 65lb to 80lb (175gsm to 215gsm), will give your covers and ephemera durability.</li>
            <li><strong>For a Vintage Feel:</strong> Try printing on cream-colored or parchment-style paper.</li>
          </ul>

          <h2>Step 3: Printer Settings</h2>
          <p>To get the best quality, you'll want to adjust your printer settings. Every printer is different, but here are the key settings to look for in your printer's dialog box:</p>
          <ul>
            <li><strong>Print Quality:</strong> Set this to 'High' or 'Best'.</li>
            <li><strong>Paper Type:</strong> Select the type of paper you're using (e.g., 'Matte Photo Paper').</li>
            <li><strong>Sizing:</strong> Choose <strong>'Actual Size'</strong> or <strong>'100%'</strong>. Avoid 'Fit to Page' or 'Scale to Fit' as this can distort the dimensions of the design.</li>
          </ul>
          <div className="my-8 not-prose bg-amber-50 border-l-4 border-boho-accent p-6 rounded-r-lg">
            <h4 className="font-bold text-boho-text">Important Tip</h4>
            <p className="text-boho-text/80">Always print a single test page first to ensure you're happy with the colors and alignment before printing the entire kit.</p>
          </div>

          <h2>Step 4: Troubleshooting</h2>
          <p>Encountering issues? Here are some common problems and solutions:</p>
          <ul>
            <li><strong>Colors look different:</strong> Colors can vary between screens and printers. Ensure your printer's ink levels are good and you've selected the correct paper type in the settings.</li>
            <li><strong>Print is blurry:</strong> Make sure you have the print quality set to 'High'. You may also need to run your printer's head cleaning utility.</li>
            <li><strong>Edges are cut off:</strong> This usually happens when 'Fit to Page' is selected. Double-check that your sizing is set to 'Actual Size' or '100%'.</li>
          </ul>
          <p>Happy printing and crafting!</p>
        </div>
      </section>
    </div>
  );
};

export default PrintingGuide;
