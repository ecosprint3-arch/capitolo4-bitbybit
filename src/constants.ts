export interface SubSection {
  id: string;
  title: string;
  content: string;
  icon?: string;
}

export interface SectionData {
  id: string;
  title: string;
  subSections: SubSection[];
}

export const DATA: SectionData[] = [
  {
    id: 'main-softwares',
    title: 'Main Softwares',
    subSections: [
      {
        id: 'word-processors',
        title: 'Word Processors',
        content: `Word processors are essential software programs used daily for writing, manipulating, and formatting text documents. These programs are generally classified into three categories: open-source software, which allows users to modify the source code; free software, which is provided at no cost but lacks source code access; and proprietary software, which is owned by companies and sold with specific usage restrictions.

The core functionality of a word processor is divided between text formatting, which focuses on the visual appearance of the text through fonts and styles, and text editing, which involves the actual creation and correction of content. Beyond basic typing, modern word processors offer advanced features like page layout management, collaborative revision tools, and templates for repetitive tasks. They also enable complex operations such as mail merge for personalized mass mailings and the creation of diverse documents ranging from simple memos to professional newsletters.`,
      },
      {
        id: 'spreadsheets',
        title: 'Spreadsheets',
        content: `A spreadsheet is a specialized program designed to display and process data in a highly structured format consisting of a grid of rows and columns. The intersection of these rows and columns creates individual cells, each identified by unique coordinates, which can contain numerical data, text data, or formulas that perform automatic calculations.

Spreadsheets are powerful tools for recording data, searching for specific items, and producing visual representations like graphs and charts. In addition to basic data entry, these programs support sophisticated formatting, such as conditional formatting that changes a cell's appearance based on its value, and sorting functions that organize text alphabetically. Common examples of this software include Microsoft Excel and Google Sheets.`,
      },
      {
        id: 'presentation',
        title: 'Presentation Software',
        content: `Presentation software allows users to create a series of frames, known as slides, within a single document to make speeches or talks more visually engaging for an audience. Each slide can integrate various media, including text, images, video, and audio, while animation effects can be applied to control how these elements appear on the screen.

Presentations are typically delivered in person with a speaker providing detailed information, but they can also be designed to run independently with recorded commentary. While this technology produces professional-looking results and helps maintain audience attention, it requires appropriate hardware and can lead to poorly designed slides if the creator focuses too much on visual effects rather than content.`,
      },
      {
        id: 'organisers',
        title: 'Electronic Organisers',
        content: `Electronic organizers help individuals manage their daily schedules and notes across multiple digital devices, offering the advantage of easy sharing and synchronization. This category includes calendaring software, which provides digital versions of traditional calendars for tracking appointments and coordinating group meetings through automated alerts.

Electronic diaries offer a flexible way to maintain journals and search through past entries, making it easier to arrange and confirm meetings over a network. Additionally, notebook applications range from simple text-based tools to advanced programs like Evernote or OneNote that can recognize handwriting and record audio during meetings or lectures.`,
      },
      {
        id: 'databases',
        title: 'Databases & DBMS',
        content: `A database is an organized system used to store and search through vast amounts of information, producing specific reports based on user queries. Databases are primarily classified as relational, where data is stored in separate tables linked by key fields, or non-relational, which includes flat-file, network, and object-oriented models.

Managing these systems requires a Database Management System (DBMS), which is the software responsible for the database engine, the logical schema, and overall data security. While the DBMS handles the underlying data structure and integrity, database applications like Microsoft Access or Oracle provide the user interface needed to search, calculate, and report on the stored information while restricting access through security protocols.`,
      },
    ],
  },
  {
    id: 'graphic-softwares',
    title: 'Graphic Softwares',
    subSections: [
      {
        id: 'painting-drawing',
        title: 'Painting & Drawing',
        content: `Graphic software is broadly divided into two fundamental categories based on how images are constructed and stored: Painting (Raster) and Drawing (Vector). 

Painting software, such as Adobe Photoshop or GIMP, works with Raster graphics (also known as Bitmaps). These images are composed of a fixed grid of colored pixels. Because they have a set resolution, enlarging a raster image often leads to "pixelation," where the individual squares become visible and the image loses clarity. This format is ideal for complex, color-rich images like photographs where subtle gradients and textures are required.

Drawing software, like Adobe Illustrator or CorelDRAW, utilizes Vector graphics. Instead of pixels, vectors use mathematical formulas to define shapes, lines, and curves. This allows vector images to be scaled to any size—from a business card to a massive billboard—without any loss of quality or sharpness. Vectors are the industry standard for logo design, typography, and technical illustrations where precision and scalability are paramount.`,
      },
      {
        id: 'photo-editing',
        title: 'Photo Editing',
        content: `Photo editing software is a specialized subset of raster graphics tools designed specifically for the manipulation and enhancement of existing digital images. While basic painting tools allow you to create from scratch, photo editors provide a vast array of sophisticated features to transform reality.

Core functionalities include basic adjustments like cropping, resizing, and color correction (brightness, contrast, saturation). More advanced tools allow for "non-destructive" editing through the use of Layers, which act like transparent sheets stacked on top of each other, allowing you to modify specific parts of an image without altering the original data. 

Professional editors also offer powerful retouching capabilities, such as red-eye removal, blemish healing, and complex filters. High-end techniques include 'Morphing' (smoothly transforming one image into another) and 'Restoration' (fixing old or damaged photographs). These tools have revolutionized industries from advertising to journalism, though they also raise important ethical questions about digital manipulation.`,
      },
      {
        id: 'dtp',
        title: 'Desktop Publishing (DTP)',
        content: `Desktop Publishing (DTP) software represents a shift from simple word processing to professional-grade page layout and design. Unlike word processors which are "flow-based" (text flows from one page to the next), DTP software is "frame-based." 

In a DTP environment, every element—whether it's a block of text, a photograph, or a graphic—is contained within its own independent frame. These frames can be positioned, rotated, and layered with extreme precision, allowing for complex layouts that would be impossible in a standard text editor. This makes DTP the essential tool for creating high-quality printed materials such as brochures, magazines, newspapers, and books.

Modern DTP programs like Adobe InDesign or QuarkXPress offer advanced typographic controls, support for professional color spaces (like CMYK for printing), and the ability to manage large, multi-page documents with consistent styles and master pages. They serve as the final assembly point where text from word processors and images from graphic editors come together to create a finished, professional product.`,
      },
    ],
  },
  {
    id: 'other-softwares',
    title: 'Other Software Programs',
    subSections: [
      {
        id: 'gps',
        title: 'GPS',
        content: `The Global Positioning System (GPS) is a satellite-based radionavigation system owned by the United States government and operated by the United States Space Force. It is one of the global navigation satellite systems (GNSS) that provides geolocation and time information to a GPS receiver anywhere on or near the Earth where there is an unobstructed line of sight to four or more GPS satellites.
        
        The system works through a process called trilateration. By measuring the time it takes for signals from multiple satellites to reach a receiver, the system can calculate the exact latitude, longitude, altitude, and speed of the user. Beyond simple navigation, GPS is critical for global telecommunications, financial markets, and emergency response services.`,
      },
      {
        id: 'vr-games',
        title: 'VR & Videogames',
        content: `Virtual Reality (VR) and video games represent the pinnacle of interactive digital entertainment and simulation. VR creates a completely artificial, computer-generated environment that users can explore and interact with, typically using specialized headsets and haptic controllers that provide physical feedback.
        
        Video games, while often utilizing similar 3D rendering technologies, focus on structured play, rules, and player agency. Modern gaming has evolved from simple 2D sprites to massive, photorealistic open worlds that utilize advanced physics engines and artificial intelligence. These technologies are now being applied beyond entertainment, in fields such as surgical training, flight simulation, and architectural visualization.`,
      },
      {
        id: 'web-creation',
        title: 'Website Creation',
        content: `Website creation is the process of planning, designing, and building a collection of digital files that determine the layout, colors, text styles, structure, graphics, images, and use of interactive features that deliver pages to your site visitors. This process has evolved from manual coding in HTML and CSS to using sophisticated Content Management Systems (CMS) and "What You See Is What You Get" (WYSIWYG) editors.
        
        A successful website creation project typically follows five key stages: defining the site's purpose and audience, securing a domain name and hosting, designing the layout and user interface (UI), creating a sitemap for navigation, and finally, developing and populating the content. Modern web design also prioritizes "responsiveness," ensuring sites look and function perfectly on everything from smartphones to large desktop monitors.`,
      },
      {
        id: 'domotica',
        title: 'Domotica (Home Automation)',
        content: `Domotica, or home automation, involves the integration of technology and services for a better quality of life in the home. It uses a combination of hardware and software to control and automate various household functions, including lighting, climate, entertainment systems, and appliances.
        
        A smart home ecosystem typically centers around a central hub or controller that allows devices to communicate with each other. This enables complex "scenes"—for example, a "Good Morning" routine that gradually raises the blinds, adjusts the thermostat, and starts the coffee maker. Beyond comfort, domotica significantly enhances home security through smart locks, cameras, and sensors that can provide real-time alerts to a user's smartphone.`,
      },
      {
        id: 'industrial',
        title: 'Industrial & Manufacturing',
        content: `The integration of ICT in industrial settings has led to the development of highly efficient, automated production environments. This field is dominated by three key technologies: Computer-Aided Design (CAD) for creating precise 2D and 3D models; Computer-Aided Manufacturing (CAM) for controlling the machinery that creates parts; and Computer-Integrated Manufacturing (CIM), which oversees the entire production process.
        
        These systems allow for rapid prototyping, reduced waste, and extreme precision. In modern "Smart Factories," robotics and automated guided vehicles (AGVs) work alongside human operators, utilizing real-time data to optimize assembly lines and predict maintenance needs before failures occur.`,
      },
      {
        id: 'business',
        title: 'Business Software',
        content: `Business software encompasses a wide range of applications designed to increase productivity, measure output, and perform business functions accurately. Key categories include Enterprise Resource Planning (ERP) for managing core business processes, Customer Relationship Management (CRM) for tracking interactions with clients, and Supply Chain Management (SCM) for overseeing the flow of goods and services.
        
        Modern business environments rely on technologies like barcodes and Radio Frequency Identification (RFID) for inventory tracking, and secure payment gateways for global e-commerce. By centralizing data and automating routine tasks, business software allows organizations to make data-driven decisions and respond quickly to market changes.`,
      },
      {
        id: 'elearning',
        title: 'E-learning',
        content: `E-learning, or electronic learning, is the delivery of education and training through digital resources. It typically utilizes a Virtual Learning Environment (VLE) or a Learning Management System (LMS), such as Moodle or Canvas, to host course materials, track student progress, and facilitate communication between instructors and learners.
        
        The flexibility of e-learning allows for "asynchronous" learning (at the student's own pace) and "blended" learning (combining digital and face-to-face instruction). Interactive content, such as quizzes, simulations, and video lectures, enhances engagement and allows for personalized learning paths that cater to individual student needs and learning styles.`,
      },
    ],
  },
  {
    id: 'new-frontiers',
    title: 'New Frontiers of ICT',
    subSections: [
      {
        id: 'industry-4-0',
        title: 'Industry 4.0',
        content: `Industry 4.0 represents the fourth industrial revolution, characterized by the "smart factory" where physical systems, the Internet of Things (IoT), and cloud computing interact. This era is defined by extreme connectivity and the use of real-time data to drive manufacturing decisions.
        
        Key technologies include 3D Printing (Additive Manufacturing), which allows for the creation of complex parts with minimal waste; Delivery Drones for autonomous logistics; and the widespread deployment of sensors that allow physical objects to "talk" to each other and to central management systems. This leads to unprecedented levels of customization and efficiency in global production.`,
      },
      {
        id: 'medical-tech',
        title: 'Medical Technology',
        content: `The intersection of ICT and medicine is pushing the boundaries of human health and capability. Advanced surgical techniques, such as LASIK and SMILE, utilize high-precision lasers controlled by sophisticated software to correct vision with minimal recovery time.
        
        Even more revolutionary is the field of Neurotechnology, which includes Brain-Computer Interfaces (BCIs). These systems allow for direct communication between the human brain and external devices, enabling paralyzed individuals to control robotic limbs or computer cursors through thought alone. These "New Frontiers" are not just treating disease but are beginning to augment human biological functions.`,
      },
      {
        id: 'ai-ar',
        title: 'AI & AR',
        content: `Artificial Intelligence (AI) and Augmented Reality (AR) are two of the most transformative technologies of the 21st century. AI involves creating systems capable of performing tasks that typically require human intelligence, such as visual perception, speech recognition, and decision-making. Through machine learning, these systems can improve their performance over time by analyzing vast amounts of data.
        
        Augmented Reality, on the other hand, enhances the real world by overlaying digital information—such as 3D models, text, or animations—onto the user's view of their physical environment. When combined, AI and AR can create intelligent, context-aware interfaces that provide users with the right information at the right time, revolutionizing everything from industrial maintenance to complex surgical procedures.`,
      },
    ],
  },
];
