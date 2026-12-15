/* Senior High School TVL track: ICT (Computer Systems Servicing, Computer Programming)
 * and Home Economics (Cookery, Bread and Pastry Production). */

registerSubject({
  id: "css",
  name: "Computer Systems Servicing",
  icon: "🖥️",
  desc: "PC hardware, installation and networking",
  strands: ["tvl"],
  grades: {
    11: {
      course: "Computer Systems Servicing: Hardware and Installation",
      lessons: [
        {
          title: "Computer Hardware, Hand Tools and Safe Work Habits",
          summary: "Before you can repair or build a computer, you must know what each part does, which tool to use, and how to work without hurting yourself or damaging the parts.",
          sections: [
            {
              heading: "Inside the system unit",
              body: [
                "Hardware means the physical parts of a computer that you can touch. Software means the programs that tell the hardware what to do. The system unit is the case that holds the main hardware parts.",
                "Each part inside has one main job. A technician who knows these jobs can guess which part is faulty just from the symptom."
              ],
              list: [
                "Motherboard: the main circuit board. Every other part connects to it.",
                "CPU (central processing unit) or processor: the ‘brain’ that carries out instructions.",
                "RAM (random access memory): temporary working memory. Its contents are erased when power is turned off.",
                "Storage drive: keeps files permanently. A hard disk drive (HDD) uses spinning disks; a solid-state drive (SSD) has no moving parts and is faster.",
                "Power supply unit (PSU): changes AC electricity from the wall outlet into the low DC voltages the parts need.",
                "Heat sink and fan: carry heat away from the CPU so it does not overheat.",
                "Video card (GPU): produces the picture sent to the monitor. Many motherboards have this built in."
              ]
            },
            {
              heading: "Devices outside the system unit",
              body: [
                "Peripherals are devices connected to the system unit. Input devices send data into the computer: keyboard, mouse, scanner, microphone, webcam. Output devices present results: monitor, printer, speakers. Storage devices such as a USB flash drive or external hard drive keep data. A touchscreen is both an input and an output device."
              ]
            },
            {
              heading: "Tools of a computer technician",
              body: ["Using the correct tool protects both you and the equipment."],
              list: [
                "Phillips (cross-head) screwdriver: for most case and drive screws.",
                "Anti-static wrist strap: safely drains static electricity from your body.",
                "Long-nose pliers and tweezers: hold or pick up small parts.",
                "Soft brush or can of compressed air: removes dust.",
                "Crimping tool and LAN tester: used for making and checking network cables.",
                "Multimeter: measures voltage, current and resistance."
              ]
            },
            {
              heading: "Occupational health and safety, ESD and 5S",
              body: [
                "Occupational health and safety (OHS) means the rules that keep workers safe. Electrostatic discharge (ESD) is the sudden flow of static electricity from your body to a part. You may not even feel it, but it can destroy chips. To prevent ESD, wear an anti-static wrist strap clipped to bare metal on the case, hold cards by their edges, and keep parts in anti-static bags.",
                "5S is a Japanese method for keeping a workplace organized: Sort (Seiri) – remove what is not needed; Set in order (Seiton) – a place for everything; Shine (Seiso) – clean; Standardize (Seiketsu) – make the first three a routine; Sustain (Shitsuke) – keep the habit."
              ],
              list: [
                "Turn off the computer and unplug the power cord before opening the case.",
                "Never open a power supply unit or a monitor; they can hold a dangerous charge even when unplugged.",
                "Keep food and drinks away from the work area and keep your hands dry.",
                "Tie back long hair, remove loose jewelry, and report damaged cords at once."
              ]
            }
          ],
          examples: [
            {
              title: "Which part is at fault?",
              problem: "A computer in a school laboratory turns on, but it shuts down by itself after ten minutes of use. The case feels very hot. Which part should the technician check first?",
              steps: [
                "List the symptom: the unit works at first, then turns off when hot.",
                "Ask which part controls heat: the heat sink and fan carry heat away from the CPU.",
                "A fan clogged with dust or not spinning lets the CPU overheat, and the computer shuts down to protect itself.",
                "Safe action: power off, unplug, wear the wrist strap, then inspect and clean the fan with a brush or compressed air."
              ],
              answer: "Check the CPU heat sink and fan first; overheating is the most likely cause."
            },
            {
              title: "Applying 5S to a messy workbench",
              problem: "A repair table in a small computer shop in the barangay is covered with broken parts, mixed screws and dust. Apply the 5S steps.",
              steps: [
                "Sort: separate working parts from junk, and dispose of the junk properly.",
                "Set in order: put screws in labeled containers and hang tools on a board.",
                "Shine: wipe the table and brush off the dust.",
                "Standardize: post a checklist that says where each tool belongs and when to clean.",
                "Sustain: follow the checklist every day until it becomes a habit."
              ],
              answer: "Sort, Set in order, Shine, Standardize, Sustain – in that order."
            }
          ],
          terms: [
            ["hardware", "the physical parts of a computer that can be touched"],
            ["motherboard", "the main circuit board that connects all the parts"],
            ["RAM", "temporary working memory that is erased when power is off"],
            ["peripheral", "a device connected to the system unit, such as a keyboard or printer"],
            ["ESD", "electrostatic discharge; a sudden flow of static electricity that can damage parts"],
            ["5S", "Sort, Set in order, Shine, Standardize, Sustain – a method of workplace organization"]
          ],
          points: [
            "Every hardware part has one main job; symptoms point to the faulty part.",
            "RAM is temporary memory; HDDs and SSDs store files permanently.",
            "Always power off and unplug before opening a computer case.",
            "Prevent ESD with a wrist strap, by holding parts at the edges, and with anti-static bags.",
            "5S keeps the workplace clean, safe and efficient."
          ]
        },
        {
          title: "Assembling a PC, BIOS/UEFI, Storage and Partitions",
          summary: "Learn the safe order for putting a desktop computer together, what happens the moment it is switched on, and how a drive is divided before use.",
          sections: [
            {
              heading: "Check compatibility first",
              body: [
                "Parts must match one another. The CPU must fit the socket of the motherboard. The RAM type (for example DDR4) must be the type the motherboard accepts. The case must fit the size, or form factor, of the motherboard (such as ATX or the smaller Micro-ATX). The power supply must provide enough watts for all parts. Always read the motherboard manual before you start."
              ]
            },
            {
              heading: "A safe order of assembly",
              body: ["Work on a clean, dry, non-metal table with your wrist strap on. Never force a part; if it does not fit, check its direction."],
              list: [
                "1. Prepare the case and install the power supply.",
                "2. Install the CPU on the motherboard: match the triangle mark, lower it gently, lock the lever.",
                "3. Apply thermal paste if needed, then attach the heat sink and fan and plug in the fan cable.",
                "4. Press the RAM into its slot until the clips at the ends click.",
                "5. Fasten the motherboard to the case on its standoffs (small spacers that keep it from touching the metal).",
                "6. Install the storage drive and any expansion cards.",
                "7. Connect the power cables, data cables and front-panel wires.",
                "8. Check everything again, then connect the monitor, keyboard and mouse and test."
              ]
            },
            {
              heading: "BIOS/UEFI and the POST",
              body: [
                "Firmware is software stored permanently on a chip. The BIOS (Basic Input/Output System) is firmware on the motherboard that starts the computer. UEFI is the newer replacement for BIOS, with mouse support and support for very large drives.",
                "When you press the power button, the firmware runs the POST (power-on self-test), a quick check of the CPU, RAM, video and keyboard. If something is wrong, you may hear beeps or see an error message. After the POST, the firmware looks for an operating system by following the boot order, the list that says which device to try first. You can enter the setup screen by pressing a key such as Del or F2 right after powering on."
              ]
            },
            {
              heading: "Storage, partitions and file systems",
              body: [
                "A partition is a section of a drive that the computer treats as a separate drive, such as C: and D:. The partition style is either MBR (older; for drives up to 2 TB and up to 4 primary partitions) or GPT (newer; for larger drives and many more partitions, used with UEFI).",
                "Formatting prepares a partition with a file system, the method used to organize files. Windows uses NTFS. FAT32 works on almost all devices but cannot hold a single file larger than 4 GB. exFAT is common for large flash drives."
              ]
            }
          ],
          examples: [
            {
              title: "Why a 500 GB drive shows about 465 GB",
              problem: "A new 500 GB hard drive is installed. Windows reports only about 465 GB. Is the drive defective? Then plan a 150 GB system partition in megabytes.",
              steps: [
                "Makers count 1 GB as 1,000,000,000 bytes, so 500 GB = 500,000,000,000 bytes.",
                "Windows counts 1 GB as 1,073,741,824 bytes (1024 × 1024 × 1024).",
                "500,000,000,000 ÷ 1,073,741,824 ≈ 465.66, so Windows shows about 465 GB. The drive is not defective.",
                "The installer asks for partition sizes in MB. 150 GB × 1024 = 153,600 MB for drive C:.",
                "The remaining space, about 465 − 150 = 315 GB, can become drive D: for the user's files."
              ],
              answer: "The drive is normal. Enter 153,600 MB for C:; about 315 GB remains for D:."
            },
            {
              title: "No display after assembly",
              problem: "A newly assembled PC powers on and the fans spin, but the screen stays black and the speaker gives repeated beeps. What should be done?",
              steps: [
                "Fans spinning means the power supply is giving power.",
                "Beeps come from the POST, which has found a problem early in start-up.",
                "The most common cause in a new build is RAM that is not fully seated.",
                "Power off, unplug, wear the wrist strap, remove the RAM and press it back until both clips click. Check also that the monitor cable is in the correct video port.",
                "Power on again and watch whether the POST finishes."
              ],
              answer: "Reseat the RAM (and check the video cable); the POST beeps point to a part that is not properly installed."
            }
          ],
          terms: [
            ["form factor", "the standard size and layout of a motherboard, case or power supply"],
            ["firmware", "software stored permanently on a chip in a device"],
            ["POST", "power-on self-test; the hardware check done at start-up"],
            ["boot order", "the list of devices the firmware checks, in order, for an operating system"],
            ["partition", "a section of a drive that is treated as a separate drive"],
            ["file system", "the method a drive uses to organize files, such as NTFS or FAT32"]
          ],
          points: [
            "Check that the CPU, RAM, motherboard, case and power supply are compatible before assembling.",
            "Never force a part; match the marks and notches.",
            "BIOS/UEFI runs the POST, then follows the boot order to find the operating system.",
            "MBR suits drives up to 2 TB; GPT suits larger drives and UEFI systems.",
            "FAT32 cannot store a single file larger than 4 GB."
          ]
        },
        {
          title: "Installing an Operating System, Drivers and Applications; Number Systems",
          summary: "A newly built computer is useless until an operating system, drivers and applications are installed. You will also learn binary, the number system every computer uses.",
          sections: [
            {
              heading: "Installing the operating system",
              body: [
                "The operating system (OS) is the main software that manages the hardware and lets you run other programs. Windows, Linux and macOS are examples. An OS is usually installed from a bootable USB flash drive, a flash drive prepared with the installer so that a computer can start from it."
              ],
              list: [
                "1. Back up any important files that are on the drive.",
                "2. Plug in the bootable USB installer (usually 8 GB or larger).",
                "3. Enter BIOS/UEFI setup or the boot menu and choose the USB drive as the first boot device.",
                "4. Follow the installer: choose language, accept the license, and select a custom (clean) installation.",
                "5. Create or choose the partition, let the installer format it, and wait for the files to copy.",
                "6. Set the user name, password, date, time and region.",
                "7. Remove the USB drive so the computer boots from its own drive."
              ]
            },
            {
              heading: "Drivers and application software",
              body: [
                "A device driver is a small program that lets the OS communicate with one hardware part, such as the video card, sound card, network adapter or printer. Without the right driver, the part may not work or may work poorly. In Windows, open Device Manager; a yellow warning mark beside a device means its driver is missing or faulty. Get drivers from the maker's disc or official website.",
                "Application software does tasks for the user: word processor, spreadsheet, web browser, media player. After the drivers, install OS updates, an antivirus program, and then the applications the user needs. Use only licensed or free and open-source software; pirated software is illegal and often carries malware."
              ]
            },
            {
              heading: "Binary and decimal numbers",
              body: [
                "People count in decimal (base 10) using the digits 0 to 9. Computers use binary (base 2), which has only two digits, 0 and 1, because a circuit is either off or on. One binary digit is a bit. Eight bits make one byte.",
                "In decimal, the place values from the right are 1, 10, 100, 1000. In binary, the place values from the right are 1, 2, 4, 8, 16, 32, 64, 128 – each is double the one before.",
                "Binary to decimal: write the place value above each bit and add the place values that have a 1. Decimal to binary: divide the number by 2 again and again, write down each remainder, and read the remainders from the last to the first."
              ]
            },
            {
              heading: "Units of storage",
              body: ["Storage sizes are built from bytes. In the binary system used by an operating system, each unit is 1024 times the one before it."],
              list: [
                "8 bits = 1 byte",
                "1024 bytes = 1 kilobyte (KB)",
                "1024 KB = 1 megabyte (MB)",
                "1024 MB = 1 gigabyte (GB)",
                "1024 GB = 1 terabyte (TB)"
              ]
            }
          ],
          examples: [
            {
              title: "Binary to decimal",
              problem: "Convert the binary number 101101 to decimal.",
              steps: [
                "Write the place values over the six bits, from the left: 32, 16, 8, 4, 2, 1.",
                "Match the bits: 1 (32), 0 (16), 1 (8), 1 (4), 0 (2), 1 (1).",
                "Add only the place values under a 1: 32 + 8 + 4 + 1.",
                "32 + 8 = 40; 40 + 4 = 44; 44 + 1 = 45."
              ],
              answer: "101101 in binary = 45 in decimal."
            },
            {
              title: "Decimal to binary",
              problem: "Convert the decimal number 156 to binary.",
              steps: [
                "156 ÷ 2 = 78 remainder 0",
                "78 ÷ 2 = 39 remainder 0",
                "39 ÷ 2 = 19 remainder 1",
                "19 ÷ 2 = 9 remainder 1",
                "9 ÷ 2 = 4 remainder 1",
                "4 ÷ 2 = 2 remainder 0",
                "2 ÷ 2 = 1 remainder 0",
                "1 ÷ 2 = 0 remainder 1",
                "Read the remainders from the last to the first: 1 0 0 1 1 1 0 0.",
                "Check: 128 + 16 + 8 + 4 = 156."
              ],
              answer: "156 in decimal = 10011100 in binary."
            }
          ],
          terms: [
            ["operating system", "the main software that manages hardware and runs other programs"],
            ["bootable USB", "a flash drive prepared so that a computer can start from it"],
            ["device driver", "a program that lets the operating system communicate with a hardware part"],
            ["application software", "a program that does a task for the user, such as a word processor"],
            ["bit", "one binary digit, either 0 or 1"],
            ["byte", "a group of eight bits"]
          ],
          points: [
            "Back up files before a clean installation, because formatting erases the partition.",
            "Install in this order: operating system, drivers, updates and antivirus, then applications.",
            "A yellow warning mark in Device Manager signals a driver problem.",
            "Binary place values double from the right: 1, 2, 4, 8, 16, 32, 64, 128.",
            "To change decimal to binary, divide by 2 repeatedly and read the remainders from last to first."
          ]
        }
      ],
      questions: [
        ["Which part of a computer changes AC electricity from the wall outlet into the DC voltages the other parts need?", "Power supply unit", "Central processing unit", "Random access memory", "Solid-state drive", 0, "The power supply unit (PSU) converts AC from the outlet into low DC voltages for the motherboard and drives."],
        ["What happens to the contents of RAM when the computer is turned off?", "They are erased", "They are saved to the CPU", "They are moved to the monitor", "They stay there permanently", 0, "RAM is temporary working memory, so its contents are lost when the power is turned off."],
        ["A technician is about to remove a RAM module. What is the best way to prevent ESD damage?", "Wear an anti-static wrist strap clipped to bare metal on the case", "Rub both hands on a dry cloth before touching the module", "Hold the module firmly by its gold contacts and chips", "Place the module on a carpet while working on the case", 0, "A wrist strap clipped to bare metal safely drains static from the body; rubbing cloth or carpet creates static and touching contacts risks damage."],
        ["A technician labels containers for screws and hangs each tool in a fixed place on a board. Which 5S step is this?", "Set in order", "Sort", "Shine", "Sustain", 0, "Set in order (Seiton) means giving every item a fixed, labeled place so it is easy to find."],
        ["What is the POST?", "A hardware check that the firmware runs at start-up", "A program that removes viruses from a drive", "A cable that joins the drive to the motherboard", "A file system used on USB flash drives", 1, "POST means power-on self-test, the quick check of main hardware done by BIOS/UEFI when the computer is switched on."],
        ["A user must copy a single 6 GB video file to a flash drive, but the copy fails even though the drive is empty and has 32 GB of space. What is the most likely reason?", "The drive is formatted as FAT32, which limits a file to 4 GB", "The drive is formatted as NTFS, which limits a file to 4 GB", "The drive uses GPT, which cannot store video files", "The drive has a boot order that blocks large files", 1, "FAT32 cannot store a single file larger than 4 GB, so a 6 GB file fails even on an empty drive."],
        ["An installer asks for the size of a 100 GB partition in megabytes. What number should be typed?", "102,400", "100,000", "10,240", "124,000", 1, "1 GB = 1024 MB, so 100 × 1024 = 102,400 MB."],
        ["Which partition style should be chosen for a 4 TB drive on a UEFI computer?", "GPT", "MBR", "FAT32", "POST", 1, "MBR supports drives only up to 2 TB; GPT supports larger drives and is used with UEFI. FAT32 is a file system and POST is a self-test."],
        ["What is the decimal value of the binary number 11001?", "25", "19", "27", "49", 2, "The place values are 16, 8, 4, 2, 1. Adding those under a 1 gives 16 + 8 + 1 = 25."],
        ["What is the binary form of the decimal number 37?", "100101", "101001", "100111", "110101", 2, "37 = 32 + 4 + 1, so the bits for 32, 16, 8, 4, 2, 1 are 1 0 0 1 0 1."],
        ["After installing Windows, a technician sees a yellow warning mark beside the network adapter in Device Manager. What does this mean?", "The driver for the adapter is missing or faulty", "The adapter has been infected by a virus", "The hard drive needs to be partitioned again", "The operating system license has expired", 2, "A yellow warning mark in Device Manager signals that the device driver is missing or not working properly."],
        ["Why should important files be backed up before a clean installation of an operating system?", "Formatting the partition erases the files on it", "The installer copies the files to the internet", "Drivers cannot be installed while files exist", "Backups make the installation run faster", 2, "A clean installation formats the chosen partition, and formatting erases the data stored there."]
      ]
    },
    12: {
      course: "Computer Systems Servicing: Networks and Maintenance",
      lessons: [
        {
          title: "Network Basics and UTP Cabling",
          summary: "A network lets computers share files, printers and the internet. This lesson explains network types, devices and layouts, and how to make the cable that joins them.",
          sections: [
            {
              heading: "What a network is",
              body: [
                "A computer network is two or more devices connected so they can share data and resources. A LAN (local area network) covers a small area such as a home, a computer shop or one school building. A WAN (wide area network) covers a large area and joins many LANs; the internet is the largest WAN."
              ]
            },
            {
              heading: "Network devices",
              body: ["Each device has its own job in moving data."],
              list: [
                "Network interface card (NIC): the part of a computer that connects it to a network, by cable or wirelessly.",
                "Switch: joins many devices by cable in one LAN and sends data only to the device it is meant for.",
                "Router: connects different networks, for example your LAN to the internet.",
                "Modem: changes the signal of the internet service provider into one your network can use.",
                "Wireless access point: lets Wi-Fi devices join the network. Home ‘Wi-Fi routers’ usually combine a router, switch and access point in one box."
              ]
            },
            {
              heading: "Topologies",
              body: [
                "A topology is the layout of a network. In a bus topology, all devices share one main cable; if that cable breaks, the network fails. In a ring topology, devices form a closed loop. In a star topology, each device has its own cable to a central switch; if one cable fails, only that device is affected. This is the layout of most LANs today. In a mesh topology, devices have several paths to one another, which is very reliable but costly."
              ]
            },
            {
              heading: "UTP cable and the wiring standards",
              body: [
                "Most LANs use UTP (unshielded twisted pair) cable, such as Cat5e or Cat6, with an RJ-45 connector at each end. Inside are eight wires twisted into four colored pairs. One cable run should not be longer than 100 meters.",
                "Hold the RJ-45 connector with the clip facing down and the gold pins facing you; pin 1 is on the left. Two standards give the color order for pins 1 to 8. They differ only in that the green and orange pairs trade places.",
                "A straight-through cable uses the same standard on both ends and connects unlike devices, such as a computer to a switch or a switch to a router. A crossover cable has T568A on one end and T568B on the other and connects like devices directly, such as computer to computer. Many newer devices adjust automatically, but technicians must still know both."
              ],
              list: [
                "T568A: white-green, green, white-orange, blue, white-blue, orange, white-brown, brown",
                "T568B: white-orange, orange, white-green, blue, white-blue, green, white-brown, brown"
              ]
            }
          ],
          examples: [
            {
              title: "Making a straight-through cable (T568B)",
              problem: "Make a patch cable to connect a computer to a switch.",
              steps: [
                "Cut the UTP cable to length and strip about 2.5 cm of the outer jacket, without cutting the wires inside.",
                "Untwist the four pairs and arrange them in T568B order: white-orange, orange, white-green, blue, white-blue, green, white-brown, brown.",
                "Flatten the wires, hold them side by side and trim them evenly to about 1.3 cm.",
                "Push the wires fully into the RJ-45 connector (clip down) until each copper tip reaches the end and the jacket is inside the connector.",
                "Squeeze firmly with the crimping tool.",
                "Repeat with the same T568B order on the other end.",
                "Test with a LAN tester: the lights 1 to 8 should blink in the same order on both units."
              ],
              answer: "Both ends in T568B give a straight-through cable, correct for computer-to-switch connections."
            },
            {
              title: "Choosing the cable",
              problem: "Which cable type is the standard choice for (a) a computer to a switch, (b) a switch to a router, and (c) two computers joined directly?",
              steps: [
                "Decide whether the two devices are unlike or like.",
                "(a) Computer and switch are unlike devices: straight-through.",
                "(b) Switch and router are unlike devices: straight-through.",
                "(c) Two computers are like devices: crossover, with T568A on one end and T568B on the other."
              ],
              answer: "(a) straight-through, (b) straight-through, (c) crossover."
            }
          ],
          terms: [
            ["LAN", "local area network; a network that covers a small area such as one building"],
            ["WAN", "wide area network; a network that covers a large area and joins many LANs"],
            ["switch", "a device that joins computers in a LAN and sends data to the intended device"],
            ["router", "a device that connects different networks, such as a LAN and the internet"],
            ["topology", "the layout or arrangement of a network"],
            ["RJ-45", "the eight-pin connector crimped onto the end of a UTP network cable"]
          ],
          points: [
            "A LAN covers a small area; a WAN covers a large area. The internet is a WAN.",
            "A switch joins devices inside one network; a router joins different networks.",
            "Star topology, with a central switch, is the most common LAN layout.",
            "T568A begins white-green, green; T568B begins white-orange, orange.",
            "Straight-through: same standard on both ends. Crossover: T568A on one end, T568B on the other."
          ]
        },
        {
          title: "IP Addressing and Setting Up a Network",
          summary: "Every device on a network needs an address. Learn how IPv4 addresses work, then set up small wired and wireless networks that are properly secured.",
          sections: [
            {
              heading: "IPv4 addresses, classes and subnet masks",
              body: [
                "An IP address is the number that identifies a device on a network, like a house address. An IPv4 address has 32 bits, written as four decimal numbers called octets, each from 0 to 255, separated by dots: 192.168.1.10.",
                "The first octet shows the class of the address. The subnet mask shows which part of the address names the network and which part names the host (the device). Under 255.255.255.0, the first three octets are the network part and the last octet is the host part. Two devices can talk directly only if their network parts are the same.",
                "In a network with the mask 255.255.255.0, the host part has 8 bits, so there are 2⁸ = 256 addresses. The first (ending in .0) is the network address and the last (ending in .255) is the broadcast address, which sends to all devices. That leaves 256 − 2 = 254 usable host addresses."
              ],
              list: [
                "Class A: first octet 1–126, default mask 255.0.0.0",
                "Class B: first octet 128–191, default mask 255.255.0.0",
                "Class C: first octet 192–223, default mask 255.255.255.0",
                "127 is reserved for loopback, which a computer uses to test itself (127.0.0.1)."
              ]
            },
            {
              heading: "Private addresses, static and DHCP",
              body: [
                "Private addresses are free to use inside any LAN but cannot travel on the internet directly; the router translates them. The private ranges are 10.0.0.0 to 10.255.255.255, 172.16.0.0 to 172.31.255.255, and 192.168.0.0 to 192.168.255.255.",
                "A static address is typed in by hand and never changes; it is used for servers, printers and routers. A dynamic address is given automatically by a DHCP server, usually the router; this is easier for phones and laptops. If a Windows computer shows an address starting with 169.254, it asked for an address but found no DHCP server. The default gateway is the address of the router, the exit to other networks."
              ]
            },
            {
              heading: "Peer-to-peer and client-server networks",
              body: [
                "In a peer-to-peer network, all computers are equal and share files or printers directly. It is cheap and simple, and it suits a home or small shop with only a few computers. In a client-server network, a central computer called a server stores files, manages user accounts and controls security, while the other computers (clients) request services from it. It costs more but is easier to manage and secure when there are many users, as in a school."
              ]
            },
            {
              heading: "Basic router and Wi-Fi security",
              body: ["Open the router's setup page by typing its address (printed on its label or in the manual) into a web browser. Then do the following."],
              list: [
                "Change the default administrator password of the router.",
                "Give the Wi-Fi network a name (SSID) that does not reveal personal details.",
                "Choose WPA2 or WPA3 security, never ‘open’ or the old WEP.",
                "Use a long Wi-Fi password that mixes letters, numbers and symbols.",
                "Keep the router's firmware updated and turn off WPS if it is not needed."
              ]
            }
          ],
          examples: [
            {
              title: "Reading an IP address",
              problem: "A computer has the IP address 192.168.1.37 and the subnet mask 255.255.255.0. Give its class, whether it is private, the network address, the broadcast address and the number of usable hosts.",
              steps: [
                "First octet is 192, which lies in 192–223: Class C.",
                "It falls in the range 192.168.0.0 to 192.168.255.255: it is a private address.",
                "The mask 255.255.255.0 makes the first three octets the network part: the network address is 192.168.1.0.",
                "The last address of that network is the broadcast address: 192.168.1.255.",
                "Usable hosts run from 192.168.1.1 to 192.168.1.254: 2⁸ − 2 = 256 − 2 = 254."
              ],
              answer: "Class C, private, network 192.168.1.0, broadcast 192.168.1.255, 254 usable hosts."
            },
            {
              title: "A two-computer peer-to-peer network",
              problem: "Two computers in a sari-sari store office must share files without a router. Set them up with static addresses.",
              steps: [
                "Connect the two computers with a network cable (crossover is the standard type for computer to computer).",
                "On PC 1, open the network adapter's IPv4 settings and type the IP address 192.168.10.1 and the subnet mask 255.255.255.0.",
                "On PC 2, type 192.168.10.2 with the same mask. The network parts (192.168.10) match and the host parts (1 and 2) differ.",
                "Test from PC 1: open the Command Prompt and type: ping 192.168.10.2",
                "Replies mean the connection works. ‘Request timed out’ means you should check the cable, the addresses and the firewall settings.",
                "Turn on file sharing and share a folder."
              ],
              answer: "Use 192.168.10.1 and 192.168.10.2 with the mask 255.255.255.0, then confirm with ping."
            }
          ],
          terms: [
            ["IP address", "the number that identifies a device on a network"],
            ["octet", "one of the four numbers, 0 to 255, in an IPv4 address"],
            ["subnet mask", "the number that separates the network part of an IP address from the host part"],
            ["DHCP", "a service that gives IP addresses to devices automatically"],
            ["default gateway", "the address of the router that leads to other networks"],
            ["SSID", "the name of a Wi-Fi network"]
          ],
          points: [
            "An IPv4 address has four octets, each from 0 to 255.",
            "Class A starts with 1–126, Class B with 128–191, Class C with 192–223.",
            "With the mask 255.255.255.0, a network has 254 usable host addresses.",
            "Static addresses are typed by hand; DHCP gives addresses automatically.",
            "Secure Wi-Fi with WPA2 or WPA3, a strong password and a changed administrator password."
          ]
        },
        {
          title: "Preventive Maintenance, Troubleshooting, Backups and Malware Protection",
          summary: "A good technician prevents problems before they happen, follows an orderly method when they do happen, and protects the user's data at all times.",
          sections: [
            {
              heading: "Preventive maintenance",
              body: ["Preventive maintenance is regular care that keeps a computer working and helps it last longer. Keep a schedule and a written record of what was done."],
              list: [
                "Hardware: with the unit off and unplugged, remove dust from fans and vents with a brush or compressed air; check that cables are firmly connected; keep the unit in a cool, dry place with space for air to flow.",
                "Software: install operating system and antivirus updates; remove programs and temporary files that are not needed; check the drive for errors.",
                "Power: use a surge protector or an AVR (automatic voltage regulator), and a UPS (uninterruptible power supply) where brownouts are common."
              ]
            },
            {
              heading: "Steps in troubleshooting",
              body: ["Troubleshooting is the orderly process of finding and fixing a fault. Do not guess or replace parts at random. Start with the simplest and cheapest possible cause."],
              list: [
                "1. Identify the problem: ask the user what happened and what changed, and observe the symptoms.",
                "2. Think of a probable cause, beginning with the obvious (Is it plugged in?).",
                "3. Test your idea to confirm the cause.",
                "4. Plan the fix and carry it out, one change at a time.",
                "5. Verify that the whole system works, and take steps so the fault does not return.",
                "6. Document the problem, the cause and the solution."
              ]
            },
            {
              heading: "Backups",
              body: [
                "A backup is a copy of data kept in another place so the data can be restored after loss. A full backup copies everything. An incremental backup copies only what changed since the last backup of any kind; it is fast but restoring needs the full backup and every incremental after it. A differential backup copies everything that changed since the last full backup; restoring needs only the full backup and the latest differential.",
                "A common guide is the 3-2-1 rule: keep 3 copies of important data, on 2 different kinds of storage, with 1 copy kept in another place (off-site), such as cloud storage."
              ]
            },
            {
              heading: "Malware and how to stay protected",
              body: ["Malware is software made to harm a computer or steal from its user."],
              list: [
                "Virus: attaches itself to files and spreads when the infected file is opened.",
                "Worm: spreads by itself across a network without the user doing anything.",
                "Trojan: pretends to be a useful program but hides a harmful one.",
                "Ransomware: locks or encrypts files and demands payment.",
                "Spyware: secretly records what the user does, such as passwords typed.",
                "Protection: keep antivirus and the operating system updated, scan flash drives before opening them, do not click unknown links or attachments, download only from official sources, use strong passwords, and keep backups."
              ]
            }
          ],
          examples: [
            {
              title: "‘No internet’ on one computer",
              problem: "In a barangay hall with five computers, one computer cannot open any website. The other four are fine. Troubleshoot it.",
              steps: [
                "Identify: only one computer is affected, so the internet service and router are working. The fault is at this computer or its cable.",
                "Probable cause, simplest first: a loose or damaged network cable. Check whether the link light at the network port is on.",
                "Test: the light is off. Plug the cable firmly at both ends; the light stays off. Swap in a known good cable; the light turns on.",
                "Confirm the address: in the Command Prompt, type ipconfig. The computer now shows an address in the same network as the others, not one that starts with 169.254.",
                "Verify: ping the router's address, then open a website.",
                "Document: write ‘Faulty patch cable replaced’ in the maintenance record."
              ],
              answer: "The patch cable was faulty. Replacing it restored the connection, and the repair was recorded."
            },
            {
              title: "A backup plan using the 3-2-1 rule",
              problem: "A small printing shop keeps all customer designs on one computer. Design a simple backup plan.",
              steps: [
                "Copy 1 is the working data on the shop computer.",
                "Copy 2: an automatic backup every night to an external hard drive (a second kind of storage).",
                "Copy 3: a weekly backup to cloud storage, which is off-site, so a fire, flood or theft at the shop cannot destroy every copy.",
                "Count: 3 copies, 2 kinds of storage (computer drive and external drive, plus cloud), 1 off-site.",
                "Test once a month by restoring a sample file, because a backup that cannot be restored is useless."
              ],
              answer: "Computer + nightly external drive backup + weekly cloud backup satisfies the 3-2-1 rule."
            }
          ],
          terms: [
            ["preventive maintenance", "regular care done to prevent faults before they happen"],
            ["troubleshooting", "the orderly process of finding and fixing a fault"],
            ["backup", "a copy of data kept elsewhere so the data can be restored"],
            ["malware", "software made to harm a computer or steal from its user"],
            ["ransomware", "malware that locks files and demands payment"],
            ["UPS", "uninterruptible power supply; a battery unit that keeps a computer running briefly during a power failure"]
          ],
          points: [
            "Clean, update and check computers on a regular schedule, and record what was done.",
            "Troubleshoot in order: identify, think of a cause, test, fix, verify, document.",
            "Always start with the simplest possible cause.",
            "Incremental backups copy changes since the last backup of any kind; differential backups copy changes since the last full backup.",
            "The 3-2-1 rule: 3 copies, 2 kinds of storage, 1 off-site."
          ]
        }
      ],
      questions: [
        ["Which device connects a home LAN to the internet by joining two different networks?", "Router", "Switch", "LAN tester", "Crimping tool", 0, "A router connects different networks, such as a LAN and the internet. A switch only joins devices inside one network."],
        ["What is the correct T568B color order from pin 1 to pin 8?", "White-orange, orange, white-green, blue, white-blue, green, white-brown, brown", "White-green, green, white-orange, blue, white-blue, orange, white-brown, brown", "White-orange, orange, white-green, green, white-blue, blue, white-brown, brown", "White-blue, blue, white-orange, orange, white-green, green, white-brown, brown", 0, "T568B starts with the orange pair on pins 1 and 2, then white-green, blue, white-blue, green, white-brown, brown."],
        ["A cable has T568A on one end and T568B on the other end. What kind of cable is it, and what is its standard use?", "Crossover; connecting two computers directly", "Straight-through; connecting a computer to a switch", "Crossover; connecting a computer to a switch", "Straight-through; connecting two computers directly", 0, "Different standards on the two ends make a crossover cable, the standard type for joining like devices such as two computers."],
        ["In a computer shop, one cable to the central switch is cut, and only one computer loses its connection. Which topology is the shop using?", "Star", "Bus", "Ring", "Loopback", 0, "In a star topology each device has its own cable to the central switch, so one broken cable affects only one device."],
        ["To which class does the IP address 172.20.5.9 belong?", "Class B", "Class A", "Class C", "Loopback", 1, "The first octet is 172, which lies in the Class B range of 128 to 191."],
        ["How many usable host addresses are there in a network with the subnet mask 255.255.255.0?", "254", "256", "255", "128", 1, "The host part has 8 bits, giving 2⁸ = 256 addresses; subtracting the network and broadcast addresses leaves 254."],
        ["A Windows computer set to get its address automatically shows the IP address 169.254.12.7. What does this suggest?", "It could not reach a DHCP server", "It has been given a static address", "It is using the loopback address", "It is connected to the internet", 1, "An address beginning with 169.254 appears when the computer asks for an address but no DHCP server answers."],
        ["Which Wi-Fi setting gives proper protection to a home network?", "WPA2 or WPA3 with a long, mixed password", "An open network with a hidden router box", "WEP with the default router password", "WPS turned on with no Wi-Fi password", 1, "WPA2 or WPA3 with a strong password is the recommended security; open networks and WEP are not secure."],
        ["What is the first step in troubleshooting?", "Identify the problem by asking questions and observing", "Replace the most expensive part of the computer", "Document the solution in the maintenance record", "Reinstall the operating system right away", 2, "Troubleshooting begins with identifying the problem; documenting is the last step, and replacing parts at random wastes time and money."],
        ["A full backup is made every Sunday. On Wednesday, a backup copies everything that changed since Sunday's full backup. What type of backup is the Wednesday one?", "Differential", "Incremental", "Full", "Off-site", 2, "A differential backup copies all changes since the last full backup. An incremental backup would copy only changes since the last backup of any kind."],
        ["All the files on a computer suddenly cannot be opened, and a message demands payment to unlock them. What type of malware is this?", "Ransomware", "Spyware", "Worm", "Trojan", 2, "Ransomware locks or encrypts files and demands payment to release them."],
        ["Which plan follows the 3-2-1 backup rule?", "Three copies, on two kinds of storage, with one copy off-site", "Three computers, two printers and one router in the office", "Three backups a day, two a week and one every month", "Three passwords, two user accounts and one antivirus", 2, "The 3-2-1 rule means 3 copies of the data, on 2 different kinds of storage, with 1 copy kept in another place."]
      ]
    }
  }
});

registerSubject({
  id: "prog",
  name: "Computer Programming",
  icon: "💻",
  desc: "Java, web pages and object-oriented code",
  strands: ["tvl"],
  grades: {
    11: {
      course: "Programming Fundamentals",
      lessons: [
        {
          title: "Programs, Algorithms, Flowcharts and Pseudocode",
          summary: "Before writing any code, a programmer plans the solution. This lesson shows what a program is and how to plan one using algorithms, flowcharts and pseudocode.",
          sections: [
            {
              heading: "What a program is",
              body: [
                "A program is a set of instructions that tells a computer exactly what to do. A computer cannot guess what you mean; it follows the instructions one by one, in order. Programming (or coding) is writing these instructions in a programming language such as Java, Python or C++.",
                "The text a programmer writes is called source code. In Java, a tool called the compiler (javac) checks the source code and translates it into bytecode, which is then run by the Java Virtual Machine (JVM)."
              ]
            },
            {
              heading: "Algorithms and the steps in making a program",
              body: [
                "An algorithm is a step-by-step procedure for solving a problem. A recipe for adobo is an algorithm; so are the steps for computing a jeepney fare. A good algorithm is clear, has its steps in the right order, and ends after a limited number of steps.",
                "Most programs follow the pattern Input – Process – Output (IPO): get data, work on it, show the result."
              ],
              list: [
                "1. Define the problem: what are the inputs and the needed output?",
                "2. Design the algorithm, using a flowchart or pseudocode.",
                "3. Write the code.",
                "4. Test and debug (find and fix errors).",
                "5. Document and maintain the program."
              ]
            },
            {
              heading: "Flowcharts and pseudocode",
              body: [
                "A flowchart is a diagram of an algorithm that uses standard shapes joined by arrows. Pseudocode is an algorithm written in short, plain-language lines that look like code but follow no strict rules. Both are planning tools, and both can be turned into any programming language."
              ],
              list: [
                "Oval (terminal): Start or End",
                "Parallelogram: input or output",
                "Rectangle: a process, such as a computation",
                "Diamond: a decision with a Yes or No answer",
                "Arrow (flow line): the direction to the next step"
              ]
            },
            {
              heading: "Three kinds of errors",
              body: ["An error in a program is called a bug."],
              list: [
                "Syntax error: the code breaks the grammar rules of the language, such as a missing semicolon. The compiler reports it and the program will not run.",
                "Runtime error: the program starts but stops while running, for example when it divides a whole number by zero.",
                "Logic error: the program runs but gives a wrong result, such as using + where × was needed. This is the hardest to find because no error message appears."
              ]
            }
          ],
          examples: [
            {
              title: "Pseudocode for change",
              problem: "Write pseudocode for a program that computes the change a customer should receive at a sari-sari store, then trace it for a ₱68 purchase paid with ₱100.",
              steps: [
                "Identify the inputs (amount due, cash given) and the output (change).",
                "START",
                "INPUT amountDue",
                "INPUT cashGiven",
                "change = cashGiven − amountDue",
                "OUTPUT change",
                "END",
                "Trace: amountDue = 68, cashGiven = 100, so change = 100 − 68 = 32."
              ],
              answer: "The algorithm outputs 32, so the change is ₱32."
            },
            {
              title: "A flowchart with a decision",
              problem: "Describe the flowchart for a program that reads a grade and prints Passed if the grade is 75 or higher, and Failed otherwise. Trace it for a grade of 74.",
              steps: [
                "Oval: Start.",
                "Parallelogram: Input grade.",
                "Diamond: Is grade ≥ 75?",
                "Yes arrow leads to a parallelogram: Output “Passed”.",
                "No arrow leads to a parallelogram: Output “Failed”.",
                "Both paths join and lead to an oval: End.",
                "Trace with 74: Is 74 ≥ 75? No, so follow the No arrow."
              ],
              answer: "For a grade of 74, the flowchart prints Failed."
            }
          ],
          terms: [
            ["program", "a set of instructions that tells a computer what to do"],
            ["algorithm", "a step-by-step procedure for solving a problem"],
            ["flowchart", "a diagram of an algorithm made of standard shapes and arrows"],
            ["pseudocode", "an algorithm written in short, plain-language lines that look like code"],
            ["compiler", "a tool that checks source code and translates it into a form the computer can run"],
            ["debugging", "finding and fixing errors in a program"]
          ],
          points: [
            "A computer follows instructions exactly and in order.",
            "Plan first: define the problem, then design the algorithm before coding.",
            "Flowchart shapes: oval for Start/End, parallelogram for input/output, rectangle for process, diamond for decision.",
            "Syntax errors stop the program from running; logic errors give wrong results without a message."
          ]
        },
        {
          title: "Variables, Data Types, Operators, Input/Output and Conditionals",
          summary: "These are the building blocks of every Java program: storing values, computing with them, talking to the user, and making decisions.",
          sections: [
            {
              heading: "Variables and data types",
              body: [
                "A variable is a named place in memory that holds a value. In Java you must declare a variable by giving its data type, the kind of value it may hold, and its name. A statement ends with a semicolon. The = sign is the assignment operator: it stores the value on its right into the variable on its left.",
                "Variable names cannot contain spaces or begin with a digit. By custom they are written in camelCase, such as totalPrice."
              ],
              list: [
                "int – whole numbers: int age = 16;",
                "double – numbers with decimals: double price = 12.50;",
                "char – one character in single quotes: char section = 'A';",
                "boolean – true or false: boolean isPassed = true;",
                "String – text in double quotes: String name = \"Liza\";"
              ]
            },
            {
              heading: "Operators",
              body: [
                "Arithmetic operators compute: + (add), − written as - (subtract), * (multiply), / (divide) and % (modulus, the remainder after division). Multiplication, division and modulus are done before addition and subtraction, unless parentheses say otherwise.",
                "Be careful with integer division: when both numbers are int, Java drops the decimal part. So 7 / 2 gives 3, and 7 % 2 gives 1. If one number is a double, the result keeps its decimals: 7 / 2.0 gives 3.5.",
                "Relational operators compare two values and give true or false: == (equal to), != (not equal to), >, <, >= and <=. Logical operators join conditions: && (and – true only if both are true), || (or – true if at least one is true), and ! (not – reverses the value)."
              ]
            },
            {
              heading: "Output and input",
              body: [
                "System.out.println() prints a line on the screen. The + sign joins (concatenates) text with a value, so System.out.println(\"Age: \" + age); prints Age: 16.",
                "To read what the user types, Java uses a Scanner object."
              ],
              list: [
                "import java.util.Scanner;   (placed at the top of the file)",
                "Scanner input = new Scanner(System.in);",
                "int age = input.nextInt();   (reads a whole number)",
                "double price = input.nextDouble();   (reads a decimal number)",
                "String name = input.nextLine();   (reads a line of text)"
              ]
            },
            {
              heading: "Conditionals: if, else if, else",
              body: [
                "A conditional statement lets a program choose what to do. The condition inside the parentheses must be true or false. Java checks the conditions from top to bottom and runs only the first block whose condition is true. The else block runs when none of the conditions is true."
              ],
              list: [
                "if (age >= 18) {",
                "    System.out.println(\"Adult\");",
                "} else {",
                "    System.out.println(\"Minor\");",
                "}"
              ]
            }
          ],
          examples: [
            {
              title: "Computing a total",
              problem: "Trace this code and give the exact output.",
              steps: [
                "int price = 45;",
                "int quantity = 3;",
                "int total = price * quantity;",
                "System.out.println(\"Total: \" + total);",
                "Trace line 1: price holds 45.",
                "Trace line 2: quantity holds 3.",
                "Trace line 3: total = 45 × 3 = 135.",
                "Trace line 4: the text Total: is joined with the value 135."
              ],
              answer: "The program prints: Total: 135"
            },
            {
              title: "Choosing a remark",
              problem: "Trace this code when grade is 82.",
              steps: [
                "int grade = 82;",
                "if (grade >= 90) {",
                "    System.out.println(\"Outstanding\");",
                "} else if (grade >= 75) {",
                "    System.out.println(\"Passed\");",
                "} else {",
                "    System.out.println(\"Needs improvement\");",
                "}",
                "First condition: 82 >= 90 is false, so skip that block.",
                "Second condition: 82 >= 75 is true, so print Passed.",
                "Because one block has already run, the else block is skipped."
              ],
              answer: "The program prints: Passed"
            }
          ],
          terms: [
            ["variable", "a named place in memory that holds a value"],
            ["data type", "the kind of value a variable may hold, such as int or String"],
            ["assignment operator", "the = sign, which stores a value into a variable"],
            ["modulus", "the % operator, which gives the remainder after division"],
            ["concatenation", "joining text with other text or values using +"],
            ["conditional statement", "a statement that runs code only when a condition is true"]
          ],
          points: [
            "Declare a variable with its data type and name, and end each statement with a semicolon.",
            "Dividing two int values drops the decimal part: 7 / 2 is 3.",
            "% gives the remainder: 7 % 2 is 1.",
            "= assigns a value; == compares two values.",
            "In an if / else if / else chain, only the first true block runs."
          ]
        },
        {
          title: "Loops, Arrays and Methods",
          summary: "Loops repeat work, arrays hold many values under one name, and methods package code so it can be reused. Together they let short programs do big jobs.",
          sections: [
            {
              heading: "Loops",
              body: [
                "A loop repeats a block of code. Each repetition is called an iteration. A for loop is used when you know how many times to repeat. Its header has three parts: a starting value, a condition that must be true to continue, and an update done after every iteration. The update i++ means ‘add 1 to i’.",
                "A while loop repeats as long as its condition is true, and is used when the number of repetitions is not known ahead. Something inside the loop must eventually make the condition false; otherwise the loop never ends. That mistake is called an infinite loop."
              ],
              list: [
                "for (int i = 1; i <= 3; i++) {",
                "    System.out.println(i);",
                "}",
                "This prints 1, then 2, then 3, each on its own line. When i becomes 4, the condition 4 <= 3 is false and the loop stops."
              ]
            },
            {
              heading: "Arrays",
              body: [
                "An array is a group of values of the same data type stored under one name. Each value is an element, and its position number is its index. Indexes start at 0, so the first element is at index 0 and the last is at index (length − 1). Using an index outside this range causes a runtime error."
              ],
              list: [
                "int[] scores = {80, 90, 85};",
                "scores[0] is 80, scores[1] is 90, scores[2] is 85.",
                "scores.length is 3 (the number of elements).",
                "scores[1] = 95;   changes the second element to 95."
              ]
            },
            {
              heading: "Methods",
              body: [
                "A method (called a function in many other languages) is a named block of code that does one task. You write it once and call it whenever needed. A method may accept parameters, the values passed into it, and may send back a result with the word return. The word before the method name is the return type; void means the method returns nothing."
              ],
              list: [
                "static int square(int n) {",
                "    return n * n;",
                "}",
                "Calling square(6) gives back 36, so int area = square(6); stores 36 in area."
              ]
            },
            {
              heading: "Using a loop with an array",
              body: ["A for loop is a natural partner of an array: let the loop variable run from 0 up to, but not including, the length of the array, and use it as the index. The condition must be i < scores.length, not i <= scores.length, because the last index is length − 1."]
            }
          ],
          examples: [
            {
              title: "Adding the numbers 1 to 5",
              problem: "Trace this code and give the output.",
              steps: [
                "int sum = 0;",
                "for (int i = 1; i <= 5; i++) {",
                "    sum = sum + i;",
                "}",
                "System.out.println(sum);",
                "i = 1: sum = 0 + 1 = 1",
                "i = 2: sum = 1 + 2 = 3",
                "i = 3: sum = 3 + 3 = 6",
                "i = 4: sum = 6 + 4 = 10",
                "i = 5: sum = 10 + 5 = 15",
                "i = 6: the condition 6 <= 5 is false, so the loop ends."
              ],
              answer: "The program prints: 15"
            },
            {
              title: "Average of quiz scores in an array",
              problem: "Trace this code and give the output.",
              steps: [
                "int[] quiz = {85, 90, 78, 87};",
                "int sum = 0;",
                "for (int i = 0; i < quiz.length; i++) {",
                "    sum = sum + quiz[i];",
                "}",
                "double average = sum / 4.0;",
                "System.out.println(\"Average: \" + average);",
                "quiz.length is 4, so i takes the values 0, 1, 2, 3.",
                "sum becomes 85, then 85 + 90 = 175, then 175 + 78 = 253, then 253 + 87 = 340.",
                "average = 340 / 4.0 = 85.0. Dividing by 4.0 (a double) keeps the decimal part."
              ],
              answer: "The program prints: Average: 85.0"
            }
          ],
          terms: [
            ["loop", "a structure that repeats a block of code"],
            ["iteration", "one repetition of a loop"],
            ["array", "a group of values of the same type stored under one name"],
            ["index", "the position number of an array element, starting at 0"],
            ["method", "a named block of code that does one task and can be called when needed"],
            ["parameter", "a value passed into a method"]
          ],
          points: [
            "Use a for loop when the number of repetitions is known, and a while loop when it is not.",
            "A loop needs something that eventually makes its condition false, or it becomes an infinite loop.",
            "Array indexes start at 0 and end at length − 1.",
            "A method is written once and can be called many times; return sends a value back."
          ]
        }
      ],
      questions: [
        ["Which flowchart shape is used for a decision that has a Yes or No answer?", "Diamond", "Oval", "Rectangle", "Parallelogram", 0, "The diamond is the decision symbol. Ovals mark Start/End, rectangles are processes and parallelograms are input/output."],
        ["A program that should compute the area of a rectangle uses length + width instead of length × width. It runs without any error message but gives wrong answers. What kind of error is this?", "Logic error", "Syntax error", "Runtime error", "Compiler error", 0, "The program runs but gives a wrong result because the wrong operation was used, which is a logic error."],
        ["What is pseudocode?", "An algorithm written in plain-language lines that look like code", "A diagram of an algorithm drawn with shapes and arrows", "A program translated by the compiler into bytecode", "A list of the error messages shown by the compiler", 0, "Pseudocode is a planning tool written in short, plain-language lines. The diagram with shapes and arrows is a flowchart."],
        ["In the steps of making a program, what should be done first?", "Define the problem", "Write the code", "Test and debug", "Draw the output", 0, "A programmer first defines the problem (inputs and needed output) before designing the algorithm and writing code."],
        ["In Java, what are the values of 17 / 5 and 17 % 5 when both numbers are int?", "3 and 2", "3.4 and 2", "2 and 3", "3 and 5", 1, "Integer division drops the decimal part, so 17 / 5 is 3; the remainder of 17 ÷ 5 is 2."],
        ["Which data type is the correct choice for storing the price ₱12.75?", "double", "int", "boolean", "char", 1, "double holds numbers with decimals. int holds only whole numbers, boolean holds true or false, and char holds one character."],
        ["What is printed by this code?  int x = 10;  if (x > 10) { System.out.println(\"High\"); } else { System.out.println(\"Low\"); }", "Low", "High", "High then Low", "Nothing is printed", 1, "10 > 10 is false, so the else block runs and prints Low."],
        ["What is the difference between = and == in Java?", "= stores a value in a variable; == compares two values", "= compares two values; == stores a value in a variable", "= is used for int values; == is used for double values", "= joins two strings; == divides two whole numbers", 1, "= is the assignment operator, while == is the relational operator that tests whether two values are equal."],
        ["Given int[] nums = {4, 8, 15, 16}; what is the value of nums[2]?", "15", "8", "16", "4", 2, "Indexes start at 0, so nums[0] is 4, nums[1] is 8 and nums[2] is 15."],
        ["What is the final value of n after this code runs?  int n = 10;  while (n > 0) { n = n - 3; }", "-2", "1", "0", "-3", 2, "n goes 10, 7, 4, 1, then −2. The loop stops only when n > 0 is false, which first happens at −2."],
        ["Given the method  static int doubleIt(int x) { return x * 2; }  what is the value of doubleIt(7) + 1?", "15", "16", "14", "9", 2, "doubleIt(7) returns 7 × 2 = 14, and 14 + 1 = 15."],
        ["How many times does the body of this loop run?  for (int i = 0; i < 4; i++) { System.out.println(\"Hi\"); }", "4 times", "3 times", "5 times", "0 times", 2, "i takes the values 0, 1, 2 and 3, which is four iterations; the loop stops when i becomes 4."]
      ]
    },
    12: {
      course: "Web Development and Object-Oriented Programming",
      lessons: [
        {
          title: "HTML Structure and Tags, CSS Selectors and the Box Model",
          summary: "HTML builds the content of a web page and CSS controls how it looks. Learn the skeleton of a page, the common tags, and how CSS sizes and spaces each element.",
          sections: [
            {
              heading: "The structure of an HTML page",
              body: [
                "HTML (HyperText Markup Language) describes the content of a web page using tags. A tag is a keyword inside angle brackets. Most tags come in pairs: an opening tag such as <p> and a closing tag with a slash, </p>. The opening tag, the content and the closing tag together form an element. Every page has the same skeleton."
              ],
              list: [
                "<!DOCTYPE html>   tells the browser this is an HTML5 page",
                "<html>   contains the whole page",
                "<head>   holds information about the page, such as the <title> shown on the browser tab",
                "<body>   holds everything the visitor sees",
                "</html>   closes the page (after </body>)"
              ]
            },
            {
              heading: "Common tags and attributes",
              body: [
                "An attribute gives extra information about an element. It is written inside the opening tag as name=\"value\". For example, in <a href=\"menu.html\">Menu</a>, the attribute href gives the address the link opens."
              ],
              list: [
                "<h1> to <h6>: headings, from the largest (<h1>) to the smallest (<h6>)",
                "<p>: a paragraph",
                "<a href=\"...\">: a link (anchor)",
                "<img src=\"...\" alt=\"...\">: an image. src is the file, alt is the text shown or read aloud if the image cannot be seen. It has no closing tag.",
                "<ul> and <ol> with <li>: an unordered (bulleted) list and an ordered (numbered) list, with each list item in <li>",
                "<br>: a line break, with no closing tag",
                "<div>: a container used to group elements"
              ]
            },
            {
              heading: "CSS rules and selectors",
              body: [
                "CSS (Cascading Style Sheets) sets colors, fonts, sizes and layout. A CSS rule has a selector, which chooses the elements to style, and a declaration block in braces that holds property: value; pairs. Example: p { color: blue; font-size: 16px; }",
                "The best practice is an external style sheet, a separate .css file linked inside <head> with <link rel=\"stylesheet\" href=\"style.css\">, so one file can style every page."
              ],
              list: [
                "Element selector: p { ... } styles every <p> element.",
                "Class selector: .promo { ... } styles every element with class=\"promo\". It begins with a dot, and many elements may share one class.",
                "ID selector: #header { ... } styles the one element with id=\"header\". It begins with #, and an id should be used only once per page."
              ]
            },
            {
              heading: "The box model",
              body: [
                "The browser treats every element as a rectangular box with four layers, from the inside out: content (the text or image), padding (space between the content and the border), border (the line around the padding), and margin (space outside the border that separates the element from its neighbors).",
                "By default, the CSS width sets only the content width. The total width of the box is content + left and right padding + left and right border. The margins add to the space the element takes on the page."
              ]
            }
          ],
          examples: [
            {
              title: "Computing the size of a box",
              problem: "A <div> has this CSS: width: 200px; padding: 10px; border: 2px solid black; margin: 15px; (default box sizing). How wide is the visible box, and how much horizontal space does it take including margins?",
              steps: [
                "Content width = 200px.",
                "Padding on the left and right: 10 + 10 = 20px.",
                "Border on the left and right: 2 + 2 = 4px.",
                "Visible box width = 200 + 20 + 4 = 224px.",
                "Margin on the left and right: 15 + 15 = 30px.",
                "Total horizontal space = 224 + 30 = 254px."
              ],
              answer: "The box is 224px wide and takes 254px of horizontal space with its margins."
            },
            {
              title: "A small page for a carinderia",
              problem: "Write the body of a page with a main heading, a paragraph of class note, and a bulleted list of two dishes. Then write a CSS rule that makes the note red.",
              steps: [
                "<body>",
                "<h1>Aling Nena's Carinderia</h1>",
                "<p class=\"note\">Open daily, 6 AM to 8 PM</p>",
                "<ul>",
                "<li>Adobo</li>",
                "<li>Sinigang</li>",
                "</ul>",
                "</body>",
                "The note has a class, so the selector begins with a dot: .note { color: red; }",
                "Check: every opening tag has its closing tag, and each <li> is inside the <ul>."
              ],
              answer: "The page shows a heading, a red note and a two-item bulleted list; the CSS rule is .note { color: red; }"
            }
          ],
          terms: [
            ["tag", "an HTML keyword inside angle brackets, such as <p>"],
            ["element", "an opening tag, its content and its closing tag taken together"],
            ["attribute", "extra information written inside an opening tag as name=\"value\""],
            ["selector", "the part of a CSS rule that chooses which elements to style"],
            ["padding", "the space between the content of an element and its border"],
            ["margin", "the space outside the border of an element"]
          ],
          points: [
            "HTML gives a page its content and structure; CSS gives it its appearance.",
            "What the visitor sees goes inside <body>; page information goes inside <head>.",
            "A class selector begins with a dot; an ID selector begins with #.",
            "Box model, from inside out: content, padding, border, margin.",
            "Total box width = content width + left and right padding + left and right border."
          ]
        },
        {
          title: "JavaScript Basics: Variables, Functions, Events and the DOM",
          summary: "JavaScript makes a web page respond to the user. Learn to store values, write functions, react to clicks and change the page while it is open.",
          sections: [
            {
              heading: "Variables and data types",
              body: [
                "JavaScript is the programming language that runs inside the web browser. It is a different language from Java, although the names are alike. Code is placed in a <script> element or in a separate .js file.",
                "Declare a variable with let if its value may change, and with const if it must stay the same. Trying to assign a new value to a const causes an error. Unlike Java, you do not write the data type; JavaScript works it out from the value."
              ],
              list: [
                "let score = 0;   (a number)",
                "const shopName = \"Tindahan ni Ana\";   (a string, which is text in quotes)",
                "let isOpen = true;   (a boolean)",
                "5 + 3 gives 8, but \"5\" + 3 gives \"53\" because + joins text when one side is a string.",
                "Use === to test whether two values are equal in both value and type."
              ]
            },
            {
              heading: "Functions",
              body: [
                "A function is a named block of code that runs when it is called. Parameters are the names in the parentheses that receive values, and return sends a result back to the caller."
              ],
              list: [
                "function add(a, b) {",
                "    return a + b;",
                "}",
                "Calling add(4, 6) gives back 10."
              ]
            },
            {
              heading: "The DOM",
              body: [
                "When a browser loads a page, it builds the DOM (Document Object Model), a tree of objects in which every HTML element is one object. JavaScript reads and changes the page through the DOM, so the page can change without being reloaded.",
                "document.getElementById(\"total\") finds the element whose id is total. Its textContent property is the text inside the element, and setting it changes what the visitor sees."
              ]
            },
            {
              heading: "Events",
              body: [
                "An event is something that happens on the page, such as a click, a key press or the page finishing loading. An event handler is the function that runs when the event happens. There are two common ways to attach one."
              ],
              list: [
                "In the HTML: <button onclick=\"greet()\">Hello</button>",
                "In the script: document.getElementById(\"btn\").addEventListener(\"click\", greet);",
                "In the second way, write greet without parentheses; you are handing the function over, not calling it yet."
              ]
            }
          ],
          examples: [
            {
              title: "A click counter",
              problem: "A page has <p id=\"total\">0</p> and <button onclick=\"addOne()\">Add</button>. Trace the script below when the button is clicked three times.",
              steps: [
                "let count = 0;",
                "function addOne() {",
                "    count = count + 1;",
                "    document.getElementById(\"total\").textContent = count;",
                "}",
                "When the page loads, count is 0 and the paragraph shows 0.",
                "Click 1: count = 0 + 1 = 1, and the paragraph text becomes 1.",
                "Click 2: count = 1 + 1 = 2, and the paragraph text becomes 2.",
                "Click 3: count = 2 + 1 = 3, and the paragraph text becomes 3.",
                "count is declared outside the function, so it keeps its value between clicks."
              ],
              answer: "After three clicks, the paragraph shows 3."
            },
            {
              title: "A discount function",
              problem: "Trace this code and state what is shown in the browser console.",
              steps: [
                "function discounted(price) {",
                "    return price * 0.9;",
                "}",
                "let finalPrice = discounted(250);",
                "console.log(\"Pay: \" + finalPrice);",
                "The call passes 250 into the parameter price.",
                "The function returns 250 × 0.9 = 225 (a 10% discount, since 10% of 250 is 25).",
                "finalPrice holds 225, and + joins it to the text Pay: ."
              ],
              answer: "The console shows: Pay: 225"
            }
          ],
          terms: [
            ["JavaScript", "the programming language that runs in the web browser and makes pages interactive"],
            ["const", "a keyword that declares a variable whose value cannot be reassigned"],
            ["function", "a named block of code that runs when it is called"],
            ["DOM", "Document Object Model; the browser's tree of objects that represents the page"],
            ["event", "something that happens on a page, such as a click or a key press"],
            ["event handler", "the function that runs when an event happens"]
          ],
          points: [
            "Use let for values that change and const for values that must not be reassigned.",
            "+ adds numbers but joins text when one side is a string.",
            "JavaScript changes the page through the DOM, for example with getElementById and textContent.",
            "An event handler is a function that runs in response to an event such as a click."
          ]
        },
        {
          title: "Object-Oriented Programming: Classes, Objects and the Four Pillars",
          summary: "Object-oriented programming organizes a program around objects that combine data and behavior. Learn classes and objects, then encapsulation, inheritance and polymorphism with Java examples.",
          sections: [
            {
              heading: "Classes and objects",
              body: [
                "In object-oriented programming (OOP), a program is built from objects. An object combines data, called fields or attributes, with actions, called methods. A class is the blueprint that describes what fields and methods its objects will have. An object is one actual thing made from the class, also called an instance.",
                "Think of a class as the plan of a house and the objects as the houses built from that plan. A constructor is a special method with the same name as the class; it runs when an object is created with the word new and gives the fields their starting values."
              ],
              list: [
                "class Student {",
                "    String name;",
                "    int gradeLevel;",
                "    Student(String n, int g) { name = n; gradeLevel = g; }",
                "    void introduce() { System.out.println(\"I am \" + name); }",
                "}",
                "Student s1 = new Student(\"Carlo\", 12);   creates an object.",
                "s1.introduce();   prints I am Carlo"
              ]
            },
            {
              heading: "Encapsulation",
              body: [
                "Encapsulation means keeping the data of an object hidden and allowing access only through its methods. In Java, fields are marked private so that code outside the class cannot change them directly, and public methods called getters and setters read or update them. This lets the class check new values and reject bad ones, such as a negative deposit."
              ]
            },
            {
              heading: "Inheritance",
              body: [
                "Inheritance lets a new class reuse the fields and methods of an existing class. The existing class is the superclass (parent) and the new one is the subclass (child). Java uses the keyword extends. A subclass has an ‘is-a’ relationship with its superclass: a Dog is an Animal. The subclass gets what the parent has and may add its own members."
              ],
              list: [
                "class Animal {",
                "    void eat() { System.out.println(\"Eating\"); }",
                "    void speak() { System.out.println(\"Some sound\"); }",
                "}",
                "class Dog extends Animal {",
                "    void speak() { System.out.println(\"Aw aw\"); }",
                "}",
                "A Dog object can call eat() even though eat() is written only in Animal."
              ]
            },
            {
              heading: "Polymorphism and abstraction",
              body: [
                "Polymorphism means ‘many forms’: the same method call behaves differently depending on the object that receives it. In the code above, Dog overrides speak(), meaning it gives its own version of a method it inherited. If a variable of type Animal refers to a Dog object, calling speak() runs the Dog version.",
                "A fourth idea, abstraction, means showing only what the user of a class needs and hiding the complicated details, the way you ride a tricycle without knowing how its engine works."
              ]
            }
          ],
          examples: [
            {
              title: "Encapsulation in a bank account",
              problem: "Trace this code and give the output.",
              steps: [
                "class Account {",
                "    private double balance = 500;",
                "    public void deposit(double amount) {",
                "        if (amount > 0) { balance = balance + amount; }",
                "    }",
                "    public double getBalance() { return balance; }",
                "}",
                "Account acct = new Account();",
                "acct.deposit(200);",
                "acct.deposit(-50);",
                "System.out.println(acct.getBalance());",
                "The new object starts with a balance of 500.",
                "deposit(200): 200 > 0 is true, so balance = 500 + 200 = 700.",
                "deposit(-50): −50 > 0 is false, so the balance is not changed.",
                "balance is private, so outside code cannot write acct.balance = 1000000; it must go through deposit()."
              ],
              answer: "The program prints: 700.0"
            },
            {
              title: "Polymorphism with Animal and Dog",
              problem: "Using the Animal and Dog classes in the lesson, trace this code.",
              steps: [
                "Animal a = new Animal();",
                "Animal b = new Dog();",
                "a.speak();",
                "b.speak();",
                "b.eat();",
                "a refers to an Animal object, so a.speak() prints Some sound.",
                "b is declared as Animal but refers to a Dog object. Java runs the method of the actual object, so b.speak() prints Aw aw.",
                "Dog does not define eat(), so b.eat() uses the inherited version and prints Eating."
              ],
              answer: "The output is three lines: Some sound, Aw aw, Eating."
            }
          ],
          terms: [
            ["class", "a blueprint that describes the fields and methods of its objects"],
            ["object", "one actual thing created from a class; also called an instance"],
            ["constructor", "a special method that runs when an object is created and sets its starting values"],
            ["encapsulation", "hiding the data of an object and allowing access only through its methods"],
            ["inheritance", "a subclass reusing the fields and methods of a superclass"],
            ["polymorphism", "the same method call behaving differently depending on the object"]
          ],
          points: [
            "A class is the blueprint; an object is an instance made from it with new.",
            "Encapsulation: private fields, reached only through public methods.",
            "Inheritance: a subclass uses extends to reuse a superclass (an ‘is-a’ relationship).",
            "Polymorphism: an overridden method runs the version of the actual object.",
            "Abstraction shows only what is needed and hides the details."
          ]
        }
      ],
      questions: [
        ["Inside which element is the content that visitors see on a web page placed?", "<body>", "<head>", "<title>", "<link>", 0, "Everything the visitor sees goes inside <body>; <head> holds information about the page, such as its title."],
        ["Which CSS selector styles every element that has class=\"promo\"?", ".promo", "#promo", "promo", "<promo>", 0, "A class selector begins with a dot. #promo would select the element whose id is promo."],
        ["An element has width: 300px; padding: 20px; border: 5px solid; with default box sizing. What is the total width of the visible box?", "350px", "325px", "300px", "340px", 0, "300 + (20 + 20) + (5 + 5) = 350px, because padding and border are added on both the left and the right."],
        ["Which tag correctly creates a link to the page menu.html?", "<a href=\"menu.html\">Menu</a>", "<a src=\"menu.html\">Menu</a>", "<link>menu.html</link>", "<p href=\"menu.html\">Menu</p>", 0, "A link is made with the <a> (anchor) tag, and its href attribute gives the address to open."],
        ["In JavaScript, what is the result of \"5\" + 3?", "\"53\"", "8", "15", "An error", 1, "When one side of + is a string, JavaScript joins the values as text, giving \"53\"."],
        ["Which statement changes the text of the element whose id is msg to Hello?", "document.getElementById(\"msg\").textContent = \"Hello\";", "document.getElementById(\"Hello\").textContent = \"msg\";", "document.textContent(\"msg\") = getElementById(\"Hello\");", "getElementById.document(\"msg\").text = Hello;", 1, "getElementById(\"msg\") finds the element, and assigning to its textContent property changes the text shown."],
        ["A script contains  const rate = 12;  and later  rate = 15;  What happens at the second statement?", "An error occurs because a const cannot be reassigned", "The value of rate changes from 12 to 15", "A new variable that is also named rate is created", "The statement is skipped and rate stays 12", 1, "A variable declared with const cannot be given a new value; trying to do so causes an error."],
        ["Given  function area(w, h) { return w * h; }  what does area(6, 4) return?", "24", "10", "64", "20", 1, "The function multiplies its two parameters: 6 × 4 = 24."],
        ["In object-oriented programming, what is a class?", "A blueprint that describes the fields and methods of objects", "A single value that is stored inside one variable", "A loop that repeats a block of code many times", "A file that holds the styles for a web page", 2, "A class is the blueprint; objects (instances) are created from it."],
        ["A Java class marks its field as private and provides public getter and setter methods. Which OOP concept is being applied?", "Encapsulation", "Inheritance", "Polymorphism", "Compilation", 2, "Encapsulation hides the data of an object and allows access only through its methods."],
        ["Which Java keyword makes the class Car a subclass of the class Vehicle?", "extends", "private", "return", "static", 2, "class Car extends Vehicle makes Car inherit the fields and methods of Vehicle."],
        ["Class Cat extends Animal and overrides speak() to print Meow, while Animal's speak() prints Some sound. What is printed by  Animal pet = new Cat();  pet.speak();", "Meow", "Some sound", "Some sound then Meow", "Nothing is printed", 2, "Java runs the method of the actual object, which is a Cat, so the overridden version prints Meow. This is polymorphism."]
      ]
    }
  }
});

registerSubject({
  id: "cookery",
  name: "Cookery and Bread & Pastry",
  icon: "🍳",
  desc: "Cooking, baking and food business skills",
  strands: ["tvl"],
  grades: {
    11: {
      course: "Cookery",
      lessons: [
        {
          title: "Kitchen Tools, Sanitation, Food Safety, Measurements and Mise en Place",
          summary: "Safe and clean work is the first skill of a cook. Learn to care for tools, keep food out of the danger zone, measure accurately and prepare before cooking.",
          sections: [
            {
              heading: "Tools, equipment, cleaning and sanitizing",
              body: [
                "Kitchen tools are small hand-held items such as knives, measuring cups, a colander (a bowl with holes for draining), a wire whisk and tongs. Equipment means larger items such as the range, oven, refrigerator and mixer. Common materials are stainless steel (strong and does not rust easily), aluminum (light and heats quickly) and cast iron (heavy and holds heat well).",
                "Cleaning and sanitizing are two different steps. Cleaning removes visible dirt, grease and food bits using soap and water. Sanitizing reduces harmful microorganisms to a safe level, using heat (such as very hot water) or an approved chemical sanitizer mixed as its label directs. Always clean first, because sanitizers do not work well on a dirty surface."
              ],
              list: [
                "1. Scrape or rinse off leftover food.",
                "2. Wash with detergent and warm water.",
                "3. Rinse with clean water.",
                "4. Sanitize.",
                "5. Air-dry; do not wipe with a used towel."
              ]
            },
            {
              heading: "Food safety and kitchen safety",
              body: [
                "Bacteria that cause food poisoning multiply fastest in the temperature danger zone, about 5°C to 60°C (41°F to 140°F). Some references place the lower limit at 4°C (40°F). Keep cold food cold, at 5°C or below, and hot food hot, at 60°C or above. Do not leave cooked or perishable food at room temperature for more than 2 hours. Cook poultry such as chicken to an internal temperature of at least 74°C (165°F).",
                "Cross-contamination is the transfer of harmful microorganisms from one food or surface to another, for example from raw chicken to salad through an unwashed chopping board."
              ],
              list: [
                "Wash hands with soap and water for at least 20 seconds before handling food and after using the toilet or touching raw meat.",
                "Use separate chopping boards and knives for raw meat and for ready-to-eat food.",
                "Store raw meat below cooked food in the refrigerator so its juices cannot drip on other food.",
                "Follow FIFO (first in, first out): use older stock before newer stock.",
                "Carry a knife with the point down, and cut on a board that does not slide.",
                "Wipe spills at once to prevent slips, and turn pot handles away from the edge of the stove.",
                "Never pour water on burning oil. Turn off the heat and cover the pan with a metal lid."
              ]
            },
            {
              heading: "Measurements and conversions",
              body: ["Accurate measuring gives the same result every time. Level dry ingredients with a straight edge, and read liquids at eye level in a clear measuring cup set on a flat surface."],
              list: [
                "3 teaspoons (tsp) = 1 tablespoon (tbsp)",
                "16 tablespoons = 1 cup",
                "1 cup = 8 fluid ounces, about 240 mL",
                "1 kilogram (kg) = 1000 grams (g), about 2.2 pounds (lb)",
                "1 pound = 16 ounces, about 454 g",
                "°F = (°C × 9 ÷ 5) + 32, and °C = (°F − 32) × 5 ÷ 9"
              ]
            },
            {
              heading: "Mise en place",
              body: ["Mise en place (say: meez ahn plahs) is a French phrase meaning ‘everything in its place’. Before turning on the stove, read the whole recipe, gather the tools, then wash, peel, cut and measure all ingredients and arrange them within reach. This saves time, prevents mistakes and keeps the work area safe and orderly."]
            }
          ],
          examples: [
            {
              title: "Converting units",
              problem: "A recipe needs ¾ cup of soy sauce, but only a tablespoon is available. It also says to bake at 180°C, but the oven dial is in °F. Convert both.",
              steps: [
                "1 cup = 16 tablespoons.",
                "¾ cup = ¾ × 16 = 12 tablespoons.",
                "For the temperature, use °F = (°C × 9 ÷ 5) + 32.",
                "180 × 9 = 1620; 1620 ÷ 5 = 324.",
                "324 + 32 = 356, so set the dial at about 350°F to 360°F."
              ],
              answer: "¾ cup = 12 tablespoons, and 180°C = 356°F."
            },
            {
              title: "Scaling a recipe",
              problem: "A recipe for 4 servings uses 1½ cups of rice and 2 tablespoons of oil. How much of each is needed for 10 servings?",
              steps: [
                "Conversion factor = new yield ÷ old yield = 10 ÷ 4 = 2.5.",
                "Rice: 1.5 cups × 2.5 = 3.75 cups = 3¾ cups.",
                "Oil: 2 tablespoons × 2.5 = 5 tablespoons.",
                "Check: 3.75 ÷ 10 = 0.375 cup per serving, the same as 1.5 ÷ 4 = 0.375."
              ],
              answer: "3¾ cups of rice and 5 tablespoons of oil."
            }
          ],
          terms: [
            ["cleaning", "removing visible dirt, grease and food bits with soap and water"],
            ["sanitizing", "reducing harmful microorganisms to a safe level with heat or chemicals"],
            ["temperature danger zone", "about 5°C to 60°C, where bacteria in food multiply fastest"],
            ["cross-contamination", "the transfer of harmful microorganisms from one food or surface to another"],
            ["FIFO", "first in, first out; using older stock before newer stock"],
            ["mise en place", "preparing and arranging all tools and ingredients before cooking"]
          ],
          points: [
            "Clean first, then sanitize, then air-dry.",
            "Keep food out of the danger zone (about 5°C to 60°C) and do not leave it out for more than 2 hours.",
            "Prevent cross-contamination: wash hands and use separate boards for raw and ready-to-eat food.",
            "3 tsp = 1 tbsp; 16 tbsp = 1 cup; 1 kg = 1000 g.",
            "Never put water on an oil fire; turn off the heat and cover the pan."
          ]
        },
        {
          title: "Cooking Methods, Stocks, Sauces and Soups",
          summary: "Choosing the right cooking method brings out the best in each ingredient, and good stocks are the base of good sauces and soups.",
          sections: [
            {
              heading: "Three groups of cooking methods",
              body: ["Cooking methods are grouped by how heat reaches the food."],
              list: [
                "Moist-heat methods cook with water, stock or steam: boiling (rapidly bubbling liquid at 100°C), simmering (gentle bubbles just below boiling), poaching (hot liquid that barely moves, for delicate food like eggs and fish), steaming (as for puto and siomai) and blanching (a very short boil followed by cold water).",
                "Dry-heat methods cook with hot air, hot metal or hot fat, with no water: roasting and baking (in an oven), grilling (over live heat, as with inihaw), sautéing (quickly in a little fat), pan-frying (in a moderate amount of fat) and deep-frying (fully covered in hot fat, as with lechon kawali).",
                "Combination methods use both: the food is usually browned first with dry heat, then cooked slowly in liquid. Braising uses large pieces and a small amount of liquid; stewing uses small pieces covered in liquid, as in kaldereta."
              ]
            },
            {
              heading: "Matching the method to the food",
              body: ["Tender cuts with little connective tissue, such as chicken breast or pork tenderloin, suit quick dry-heat methods. Tough cuts with much connective tissue, such as beef shank, need long, slow cooking with moisture, which softens the connective tissue. That is why bulalo is simmered for hours."]
            },
            {
              heading: "Stocks",
              body: [
                "A stock is a flavorful liquid made by simmering bones, vegetables and seasonings in water. It is the base of sauces and soups. White stock uses bones that are not browned; brown stock uses bones and vegetables that are browned first, giving a deeper color and flavor. Fish stock cooks in far less time than beef stock.",
                "Mirepoix (say: meer-pwah) is the mix of chopped vegetables that flavors a stock: 2 parts onion, 1 part carrot and 1 part celery by weight."
              ],
              list: [
                "Start with cold water so the stock stays clear.",
                "Simmer gently; do not boil hard, or the stock turns cloudy.",
                "Skim off the scum and fat that rise to the top.",
                "Do not add salt, because the stock will later be reduced or seasoned in the final dish.",
                "Strain, cool quickly and refrigerate."
              ]
            },
            {
              heading: "Sauces and soups",
              body: [
                "A sauce is a flavored liquid, usually thickened, served with food to add moisture and flavor. Many sauces are thickened with roux (say: roo), equal parts by weight of fat and flour cooked together. The five classic ‘mother sauces’ are the bases from which many other sauces are made.",
                "Soups are grouped as clear soups, such as broth and consommé (a perfectly clear, rich broth), and thick soups, such as cream soup, purée (thickened by mashing its own ingredients, like squash soup), bisque (made from shellfish) and chowder (a chunky soup)."
              ],
              list: [
                "Béchamel: milk thickened with white roux",
                "Velouté: white stock thickened with blond roux",
                "Espagnole (brown sauce): brown stock thickened with brown roux",
                "Tomato sauce: tomatoes cooked with stock and seasonings",
                "Hollandaise: warm egg yolks and butter beaten into a smooth emulsion"
              ]
            }
          ],
          examples: [
            {
              title: "Naming the method",
              problem: "Classify the cooking method used for each: (a) inihaw na bangus, (b) puto, (c) pork adobo that is browned first and then cooked slowly in vinegar and soy sauce, (d) fried lumpia.",
              steps: [
                "(a) Cooked over live charcoal with no liquid: grilling, a dry-heat method.",
                "(b) Cooked by steam from boiling water: steaming, a moist-heat method.",
                "(c) Browned with dry heat, then cooked slowly in liquid: a combination method (braising or stewing).",
                "(d) Covered in hot oil: deep-frying. Fat is not water, so this is a dry-heat method."
              ],
              answer: "(a) dry heat, (b) moist heat, (c) combination, (d) dry heat."
            },
            {
              title: "Mirepoix for a stock",
              problem: "A chicken stock recipe needs 400 g of mirepoix. How many grams each of onion, carrot and celery are needed?",
              steps: [
                "The ratio is 2 parts onion : 1 part carrot : 1 part celery, a total of 4 parts.",
                "One part = 400 g ÷ 4 = 100 g.",
                "Onion: 2 × 100 = 200 g. Carrot: 100 g. Celery: 100 g.",
                "Check: 200 + 100 + 100 = 400 g."
              ],
              answer: "200 g onion, 100 g carrot and 100 g celery."
            }
          ],
          terms: [
            ["simmering", "cooking in liquid with gentle bubbles, just below the boiling point"],
            ["braising", "browning food, then cooking it slowly in a small amount of liquid"],
            ["stock", "a flavorful liquid made by simmering bones, vegetables and seasonings in water"],
            ["mirepoix", "a mix of 2 parts onion, 1 part carrot and 1 part celery used to flavor stocks"],
            ["roux", "equal parts by weight of fat and flour cooked together to thicken sauces"],
            ["consommé", "a rich broth that has been made perfectly clear"]
          ],
          points: [
            "Moist heat uses water or steam; dry heat uses hot air, metal or fat; combination methods use both.",
            "Deep-frying is a dry-heat method because fat contains no water.",
            "Tough cuts need long, slow, moist cooking; tender cuts suit quick dry heat.",
            "For a clear stock: start in cold water, simmer gently and skim.",
            "The five mother sauces are béchamel, velouté, espagnole, tomato and hollandaise."
          ]
        },
        {
          title: "Egg, Starch and Vegetable Dishes, and Costing a Recipe",
          summary: "Eggs, starches and vegetables are everyday ingredients that need correct handling. This lesson also shows how to compute the cost and selling price of a dish.",
          sections: [
            {
              heading: "Eggs",
              body: [
                "An egg has a shell, an air cell at the wide end, a white (albumen), a yolk, and chalazae, the twisted white cords that hold the yolk in the center. A fresh egg has a small air cell, so it sinks and lies flat in a bowl of water; a very old egg floats because its air cell has grown. When broken, a fresh egg has a thick white and a high, round yolk.",
                "Eggs can be boiled, poached, fried, scrambled or made into omelets. Use moderate heat, since high heat makes eggs tough and rubbery. Boiling an egg too long causes a harmless greenish ring around the yolk; cool boiled eggs at once in cold water to help prevent it. Keep eggs refrigerated and cook them until the white is firm."
              ],
              list: [
                "Binding: holds ingredients together, as in meatballs and embutido",
                "Leavening: beaten eggs trap air that makes cakes rise",
                "Thickening: sets custards such as leche flan",
                "Emulsifying: the yolk keeps oil and liquid mixed, as in mayonnaise",
                "Coating: helps breadcrumbs stick to fried food"
              ]
            },
            {
              heading: "Cereals and starch",
              body: [
                "Cereals are grains such as rice, corn and wheat. Starch is the main carbohydrate in grains and in root crops like kamote and cassava. When starch is heated in liquid, its granules absorb water, swell and thicken the liquid. This is called gelatinization, and it is what thickens gravy, maja blanca and champorado.",
                "To prevent lumps, first mix starch with a little cold liquid before adding it to hot liquid, and stir while it cooks. Cook pasta uncovered in plenty of rapidly boiling salted water until al dente (say: al den-tay), which means ‘to the tooth’: tender but still slightly firm when bitten."
              ]
            },
            {
              heading: "Vegetables",
              body: [
                "Vegetables are classified by the part of the plant that is eaten: roots (carrot, kamote, radish), bulbs (onion, garlic), stems (celery, asparagus), leaves (pechay, kangkong, malunggay), flowers (cauliflower, broccoli), fruits (tomato, eggplant, squash) and seeds (corn, mung beans).",
                "Their colors come from pigments: chlorophyll (green), carotenoids (yellow and orange) and anthocyanins (red and purple). Overcooking turns green vegetables dull olive and destroys nutrients, especially vitamin C, which dissolves in water and is damaged by heat."
              ],
              list: [
                "Wash vegetables before cutting, not after.",
                "Cut into uniform pieces so they cook evenly.",
                "Cook quickly in a small amount of water, just until tender-crisp.",
                "Serve soon after cooking."
              ]
            },
            {
              heading: "Costing a recipe",
              body: [
                "Costing tells a cook whether a dish will earn money. The recipe cost is the total cost of all the ingredients used. The cost per serving is the recipe cost divided by the yield, which is the number of servings produced. The markup is the amount added to the cost to cover labor, fuel, rent and profit. Here it is computed as a percentage of the cost.",
                "Markup = cost per serving × markup percentage. Selling price = cost per serving + markup. Count only the amount actually used: if a 1 kg bag of flour costs ₱60 and the recipe uses 250 g, the cost is ₱60 × 250 ÷ 1000 = ₱15."
              ]
            }
          ],
          examples: [
            {
              title: "Costing a vegetable omelet",
              problem: "A recipe for 10 servings of vegetable omelet uses 12 eggs at ₱9 each, onions worth ₱20, tomatoes worth ₱25, bell pepper worth ₱30, and oil and seasonings worth ₱17. Find the cost per serving, and the selling price at a 50% markup.",
              steps: [
                "Eggs: 12 × ₱9 = ₱108.",
                "Recipe cost: ₱108 + ₱20 + ₱25 + ₱30 + ₱17 = ₱200.",
                "Cost per serving: ₱200 ÷ 10 = ₱20.",
                "Markup: ₱20 × 0.50 = ₱10.",
                "Selling price: ₱20 + ₱10 = ₱30.",
                "Check: selling all 10 servings brings in 10 × ₱30 = ₱300, which is ₱100 more than the ₱200 cost."
              ],
              answer: "Cost per serving is ₱20; the selling price is ₱30 per serving."
            },
            {
              title: "Pricing pancit for a canteen",
              problem: "A tray of pancit canton costs ₱420 in ingredients and yields 12 servings. The canteen uses a 40% markup. What should one serving sell for?",
              steps: [
                "Cost per serving: ₱420 ÷ 12 = ₱35.",
                "Markup: ₱35 × 0.40 = ₱14.",
                "Selling price: ₱35 + ₱14 = ₱49.",
                "For easier change, the canteen may round the price up to ₱50."
              ],
              answer: "₱49 per serving, which may be rounded up to ₱50."
            }
          ],
          terms: [
            ["albumen", "the white of an egg"],
            ["gelatinization", "the swelling of starch granules in hot liquid, which thickens the liquid"],
            ["al dente", "pasta cooked until tender but still slightly firm when bitten"],
            ["yield", "the number of servings or pieces a recipe produces"],
            ["markup", "the amount added to the cost of a product to cover expenses and profit"],
            ["selling price", "the cost per serving plus the markup"]
          ],
          points: [
            "A fresh egg sinks and lies flat in water; a very old egg floats.",
            "Cook eggs with moderate heat, since high heat makes them tough.",
            "Starch thickens liquid when heated (gelatinization); mix it with cold liquid first to avoid lumps.",
            "Cook vegetables quickly in little water to keep their color and vitamin C.",
            "Cost per serving = recipe cost ÷ yield; selling price = cost per serving + markup."
          ]
        }
      ],
      questions: [
        ["What is the difference between cleaning and sanitizing?", "Cleaning removes visible dirt; sanitizing reduces harmful microorganisms", "Cleaning uses heat or chemicals; sanitizing uses only soap and water", "Cleaning is done after cooking; sanitizing is done after eating", "Cleaning is for large equipment; sanitizing is for small tools", 0, "Cleaning removes dirt and grease with soap and water, while sanitizing uses heat or chemicals to reduce microorganisms to a safe level."],
        ["A tray of cooked menudo is being held at 35°C on a buffet table. Why is this unsafe?", "35°C is inside the temperature danger zone, where bacteria multiply fast", "35°C is hot enough to burn the sauce and spoil the flavor", "35°C is below freezing, so the meat will become tough", "35°C causes cross-contamination between the meat and sauce", 0, "The danger zone is about 5°C to 60°C. Hot food should be held at 60°C or above."],
        ["How many tablespoons are there in ½ cup?", "8 tablespoons", "6 tablespoons", "12 tablespoons", "4 tablespoons", 0, "1 cup = 16 tablespoons, so ½ cup = 8 tablespoons."],
        ["Oil in a frying pan catches fire. What is the safe thing to do?", "Turn off the heat and cover the pan with a metal lid", "Pour a glass of cold water onto the burning oil", "Carry the burning pan quickly to the kitchen sink", "Fan the flames hard with a dry kitchen towel", 0, "Covering the pan cuts off air and puts out the fire. Water makes burning oil splatter and spread, and moving the pan can spill burning oil."],
        ["Which of these is a moist-heat cooking method?", "Steaming", "Grilling", "Roasting", "Deep-frying", 1, "Steaming cooks with steam from boiling water. Grilling, roasting and deep-frying are dry-heat methods."],
        ["A cook has a tough cut of beef shank with much connective tissue. Which method suits it best?", "Simmering or braising slowly in liquid for a long time", "Sautéing quickly in a little fat over high heat", "Grilling for a few minutes over hot charcoal", "Blanching briefly and then chilling in cold water", 1, "Long, slow cooking with moisture softens connective tissue, so tough cuts are simmered, braised or stewed."],
        ["A stock needs 600 g of mirepoix. How much onion should be used?", "300 g", "200 g", "150 g", "400 g", 1, "Mirepoix is 2 parts onion, 1 part carrot, 1 part celery (4 parts). One part is 600 ÷ 4 = 150 g, so onion is 2 × 150 = 300 g."],
        ["Which mother sauce is made of milk thickened with white roux?", "Béchamel", "Velouté", "Espagnole", "Hollandaise", 1, "Béchamel is milk thickened with white roux. Velouté uses white stock, espagnole uses brown stock, and hollandaise is an emulsion of egg yolks and butter."],
        ["An egg is placed in a bowl of water and it floats at the top. What does this show?", "The egg is very old, because its air cell has grown large", "The egg is very fresh, because its white is still thick", "The egg is already cooked, because its yolk is firm", "The egg is fertilized, because its yolk is heavy", 2, "As an egg ages, its air cell grows, so a very old egg floats while a fresh egg sinks and lies flat."],
        ["In making leche flan, the egg mixture sets into a smooth custard when heated. Which function of eggs is this?", "Thickening", "Coating", "Leavening", "Emulsifying", 2, "Eggs thicken and set liquids when heated, which is how custards such as leche flan are formed."],
        ["A recipe costs ₱360 in ingredients and yields 8 servings. With a 50% markup on cost, what is the selling price per serving?", "₱67.50", "₱45.00", "₱60.00", "₱90.00", 2, "Cost per serving = 360 ÷ 8 = ₱45. Markup = 45 × 0.50 = ₱22.50. Selling price = 45 + 22.50 = ₱67.50."],
        ["Which practice best keeps the color and vitamin C of green vegetables?", "Cooking them quickly in a small amount of water until tender-crisp", "Boiling them for a long time in a large pot of water", "Cutting them into pieces and then soaking them overnight", "Cooking them early and keeping them warm for hours", 2, "Vitamin C dissolves in water and is damaged by heat, so short cooking in little water keeps more nutrients and color."]
      ]
    },
    12: {
      course: "Bread and Pastry Production",
      lessons: [
        {
          title: "Baking Tools, Ingredients and Their Functions, and Accurate Measuring",
          summary: "Baking is exact work: each ingredient has a job, and a small error in measuring can spoil the product. Learn the tools, the ingredients and how to measure correctly.",
          sections: [
            {
              heading: "Baking tools and equipment",
              body: ["Prepare the correct tools before starting, and check that the oven is working and clean."],
              list: [
                "Measuring tools: a weighing scale, dry measuring cups (filled to the rim and leveled), a liquid measuring cup (clear, with a spout and markings on the side) and measuring spoons",
                "Mixing tools: mixing bowls, wooden spoon, wire whisk, rubber scraper, electric mixer and flour sifter",
                "Shaping tools: rolling pin, dough cutter, pastry blender (for cutting fat into flour) and pastry brush",
                "Baking pans: loaf pan, muffin pan, round and square cake pans, tube pan (for chiffon cake) and baking sheet",
                "Others: oven, oven thermometer, timer, cooling rack and oven mitts"
              ]
            },
            {
              heading: "Flour and gluten",
              body: [
                "Flour gives structure to baked products. When wheat flour is mixed with water and kneaded, its proteins form gluten, a stretchy network that traps gas and lets dough rise. The more protein in the flour, the stronger the gluten."
              ],
              list: [
                "Bread flour (hard or strong flour): the most protein, about 12–14%. Used for yeast breads such as pandesal and loaf bread.",
                "All-purpose flour: medium protein, about 10–11%. Used for cookies, pastries and general baking.",
                "Cake flour (soft flour): the least protein, about 7–9%. Used for soft, tender cakes such as chiffon."
              ]
            },
            {
              heading: "Other ingredients and their functions",
              body: ["A leavening agent, or leavener, produces gas that makes dough or batter rise. Every other ingredient also has a specific job."],
              list: [
                "Yeast: a living microorganism that feeds on sugar and gives off carbon dioxide gas (fermentation). It is a biological leavener.",
                "Baking soda: a chemical leavener that needs an acid ingredient (such as buttermilk, calamansi juice or brown sugar) and moisture to release gas.",
                "Baking powder: baking soda already mixed with a dry acid. ‘Double-acting’ powder releases gas twice, when moistened and again when heated.",
                "Fat or shortening (butter, margarine, lard, oil): makes the product tender by shortening the gluten strands; adds flavor and moisture.",
                "Sugar: sweetens, helps the crust brown, keeps the product moist and feeds the yeast.",
                "Eggs: add structure, color, richness and leavening.",
                "Liquids (water, milk): moisten the flour so gluten can form, and dissolve sugar and salt.",
                "Salt: improves flavor and controls the action of yeast."
              ]
            },
            {
              heading: "Measuring accurately",
              body: [
                "Weighing on a scale is the most accurate way to measure. Bakers also use baker's percentage, in which the weight of flour is always 100% and each other ingredient is stated as a percentage of the flour weight.",
                "To change oven temperatures, use °C = (°F − 32) × 5 ÷ 9. For example, 350°F is about 177°C."
              ],
              list: [
                "Flour: sift first, spoon lightly into a dry measuring cup, and level with a straight edge. Do not pack, shake or tap the cup.",
                "Brown sugar: pack firmly into the cup so it holds its shape when turned out.",
                "Liquids: set the liquid measuring cup on a flat surface and read it at eye level.",
                "Solid fat: press into the cup to remove air spaces, then level."
              ]
            }
          ],
          examples: [
            {
              title: "Using baker's percentage",
              problem: "A bread formula is: flour 100%, water 60%, sugar 8%, yeast 2%, salt 1.5%. How many grams of each are needed for 500 g of flour, and what is the total weight of the dough?",
              steps: [
                "Flour is 100% = 500 g.",
                "Water: 60% of 500 = 0.60 × 500 = 300 g.",
                "Sugar: 8% of 500 = 0.08 × 500 = 40 g.",
                "Yeast: 2% of 500 = 0.02 × 500 = 10 g.",
                "Salt: 1.5% of 500 = 0.015 × 500 = 7.5 g.",
                "Total dough: 500 + 300 + 40 + 10 + 7.5 = 857.5 g."
              ],
              answer: "300 g water, 40 g sugar, 10 g yeast and 7.5 g salt; the dough weighs 857.5 g."
            },
            {
              title: "Choosing the flour",
              problem: "Which flour suits (a) pandesal, (b) chiffon cake and (c) chocolate chip cookies?",
              steps: [
                "(a) Pandesal is a yeast bread that needs strong gluten to hold gas: bread flour.",
                "(b) Chiffon cake must be soft and tender, so little gluten is wanted: cake flour.",
                "(c) Cookies need a medium structure: all-purpose flour."
              ],
              answer: "(a) bread flour, (b) cake flour, (c) all-purpose flour."
            }
          ],
          terms: [
            ["gluten", "the stretchy network formed when wheat flour proteins are mixed with water and kneaded"],
            ["leavening agent", "an ingredient that produces gas and makes dough or batter rise"],
            ["fermentation", "the process in which yeast feeds on sugar and gives off carbon dioxide gas"],
            ["shortening", "fat used in baking, which makes products tender by shortening gluten strands"],
            ["baker's percentage", "a formula in which each ingredient is a percentage of the flour weight"],
            ["sifting", "passing flour through a fine screen to remove lumps and add air"]
          ],
          points: [
            "Bread flour has the most protein; cake flour has the least.",
            "Yeast is a biological leavener; baking soda and baking powder are chemical leaveners.",
            "Baking soda needs an acid; baking powder already contains one.",
            "Spoon and level flour, pack brown sugar, and read liquids at eye level.",
            "Weighing is the most accurate way to measure."
          ]
        },
        {
          title: "Yeast Breads and Quick Breads: Mixing Methods, Stages and Common Faults",
          summary: "Bakery products rise in different ways and are mixed in different ways. Learn the main methods, the stages of making bread, and how to trace a fault to its cause.",
          sections: [
            {
              heading: "Yeast breads and quick breads",
              body: [
                "Yeast breads are leavened by yeast. They need kneading to develop gluten and time for fermentation, so they take hours to make. A lean dough has little or no fat and sugar, as in French bread; a rich dough has more fat, sugar and eggs, as in ensaymada.",
                "Quick breads are leavened by baking powder, baking soda or steam, so they can be baked right after mixing. Muffins, biscuits, banana bread, pancakes and waffles are quick breads. They are mixed only briefly, because too much mixing develops gluten and makes them tough."
              ]
            },
            {
              heading: "Mixing methods",
              body: ["The mixing method decides the texture of the product."],
              list: [
                "Straight dough method (yeast bread): all the ingredients are mixed together in one step, then kneaded.",
                "Sponge method (yeast bread): part of the flour, the water and the yeast are mixed and left to ferment into a ‘sponge’; the rest of the ingredients are added afterward. It gives more flavor.",
                "Creaming method (butter cakes, cookies): fat and sugar are beaten until light and fluffy, eggs are added, then the dry and liquid ingredients are added alternately.",
                "Muffin method (muffins, pancakes): dry ingredients are combined in one bowl and liquid ingredients in another, then the two are stirred together only until the flour is moistened. The batter should look lumpy.",
                "Biscuit method (biscuits, scones, pie crust): cold solid fat is cut into the flour until it looks like coarse crumbs, then liquid is added and the dough is handled lightly. The bits of fat make the product flaky."
              ]
            },
            {
              heading: "Stages of bread making",
              body: ["Proofing is the final rise of the shaped dough before baking. Oven spring is the quick rise of the dough in the first minutes inside the hot oven."],
              list: [
                "1. Scaling: measuring the ingredients",
                "2. Mixing and kneading: to combine and develop gluten",
                "3. Bulk fermentation: the first rise, until about double in size",
                "4. Punching down: pressing out gas and evening out the temperature",
                "5. Dividing: cutting the dough into pieces of equal weight",
                "6. Rounding: shaping the pieces into smooth balls",
                "7. Benching: a short rest that relaxes the gluten",
                "8. Make-up and panning: final shaping and placing in pans",
                "9. Proofing: the final rise",
                "10. Baking",
                "11. Cooling: on a rack, so steam can escape",
                "12. Storing"
              ]
            },
            {
              heading: "Common faults and their causes",
              body: ["When a product fails, look for the cause and correct it in the next batch."],
              list: [
                "Bread with poor volume and a dense, heavy texture: too little or old yeast, too much salt, liquid so hot that it killed the yeast, or not enough proofing.",
                "Bread with large holes, a sour smell or a collapsed top: proofed for too long.",
                "Crust too pale: oven not hot enough or too little sugar.",
                "Crust too dark: oven too hot or too much sugar.",
                "Muffins with long tunnels inside and peaked tops: overmixed batter.",
                "Tough biscuits: too much kneading or handling."
              ]
            }
          ],
          examples: [
            {
              title: "Dividing pandesal dough",
              problem: "A baker in a neighborhood bakery has 1,800 g of pandesal dough and wants pieces of 45 g each. How many pieces will there be, and how many trays are needed if a tray holds 20 pieces?",
              steps: [
                "Number of pieces = total dough ÷ weight per piece = 1,800 ÷ 45.",
                "45 × 40 = 1,800, so there are 40 pieces.",
                "Trays needed = 40 ÷ 20 = 2 trays.",
                "Weigh each piece on a scale during the dividing stage so all the pieces bake evenly."
              ],
              answer: "40 pieces of pandesal, filling 2 trays."
            },
            {
              title: "Finding the cause of a fault",
              problem: "A student's banana muffins came out tough, with pointed tops and long tunnels inside. She used the correct recipe and oven temperature. What went wrong?",
              steps: [
                "Recipe and oven are correct, so look at the method.",
                "Muffins use the muffin method: wet and dry ingredients are stirred only until the flour is moistened.",
                "Tunnels, peaks and toughness are the signs of overmixing, which develops too much gluten.",
                "Correction: stir just until no dry flour shows, and accept a lumpy batter."
              ],
              answer: "The batter was overmixed; next time stir only until the ingredients are just combined."
            }
          ],
          terms: [
            ["quick bread", "bread leavened by baking powder, baking soda or steam instead of yeast"],
            ["lean dough", "yeast dough with little or no fat and sugar"],
            ["kneading", "working dough by pressing, folding and stretching to develop gluten"],
            ["proofing", "the final rise of shaped dough before baking"],
            ["oven spring", "the quick rise of dough during the first minutes of baking"],
            ["creaming", "beating fat and sugar together until light and fluffy"]
          ],
          points: [
            "Yeast breads need kneading and fermentation time; quick breads are baked right after mixing.",
            "Straight dough mixes everything in one step; the sponge method ferments part of the dough first.",
            "In the muffin method, stir only until moistened, since overmixing causes tunnels.",
            "Bread stages run from scaling to storing, with proofing just before baking.",
            "Dense bread points to weak yeast or underproofing; holes and a sour smell point to overproofing."
          ]
        },
        {
          title: "Pastry, Cakes, Fillings and Icings; Storage, Packaging and Pricing",
          summary: "Complete your baking skills with pastries and cakes, then learn to keep products fresh, pack them properly and set a price that earns a fair profit.",
          sections: [
            {
              heading: "Kinds of pastry",
              body: ["Pastry is a dough of flour, fat and liquid, and the baked products made from it. Keep ingredients cold and handle the dough as little as possible so it stays tender and flaky."],
              list: [
                "Pie or short crust: made by the biscuit method and used for pies, tarts and empanada. A classic formula is 3-2-1 dough: 3 parts flour, 2 parts fat and 1 part cold water, by weight.",
                "Puff pastry: dough folded many times around layers of butter (laminated). Steam puffs the layers apart in the oven.",
                "Choux pastry (say: shoo): a soft cooked paste that is piped and baked into hollow shells for cream puffs and éclairs. It is leavened by steam.",
                "Phyllo: paper-thin sheets layered with melted butter."
              ]
            },
            {
              heading: "Kinds of cake",
              body: [
                "Shortened or butter cakes contain solid fat and are usually made by the creaming method; pound cake and most birthday cakes are examples. Unshortened or foam cakes, such as sponge cake and angel food cake, contain little or no fat and rise mainly from air beaten into eggs. Chiffon cake is a combination: it contains oil and is also lifted by beaten egg whites.",
                "A cake is done when a toothpick pushed into the center comes out clean, the top springs back when touched lightly, and the cake begins to pull away from the sides of the pan."
              ]
            },
            {
              heading: "Fillings and icings",
              body: ["Icing or frosting adds flavor and beauty and helps keep a cake moist. Let the cake cool completely before icing it, or the icing will melt."],
              list: [
                "Buttercream: butter or shortening beaten with sugar; smooth and easy to pipe",
                "Boiled icing: hot sugar syrup beaten into egg whites; light and fluffy",
                "Royal icing: powdered sugar and egg whites; dries hard, for fine decorations",
                "Fondant: a smooth sugar paste rolled out to cover cakes",
                "Ganache: chocolate melted with cream",
                "Fillings: custard or pastry cream, fruit fillings, and yema. Products with cream, custard or egg fillings spoil quickly and must be kept refrigerated."
              ]
            },
            {
              heading: "Storage, packaging and pricing",
              body: [
                "Cool baked products completely before packing. Warm products give off moisture inside the package, which makes them soggy and lets molds grow. Store breads in clean, airtight packaging in a cool, dry place; keep cream-filled products at 5°C or below; and follow FIFO.",
                "Packaging protects the product from dirt and damage, keeps it fresh, and gives information. A label should show the product name, ingredients (including allergens such as egg, milk, wheat and nuts), net weight, the maker's name and address, and the production and expiry dates.",
                "To set a price, add all costs: ingredients, packaging and overhead (fuel, electricity, labor). Unit cost = total cost ÷ yield. Markup = unit cost × markup percentage. Selling price = unit cost + markup."
              ]
            }
          ],
          examples: [
            {
              title: "Pricing banana muffins",
              problem: "One batch of 24 banana muffins uses flour ₱40, sugar ₱30, eggs ₱27, bananas ₱35, oil ₱28 and other ingredients ₱10. Each muffin needs a ₱1 paper cup, and overhead for the batch is ₱46. Find the selling price per muffin at a 60% markup on cost.",
              steps: [
                "Ingredients: 40 + 30 + 27 + 35 + 28 + 10 = ₱170.",
                "Packaging: 24 × ₱1 = ₱24.",
                "Total cost: ₱170 + ₱24 + ₱46 = ₱240.",
                "Unit cost: ₱240 ÷ 24 = ₱10 per muffin.",
                "Markup: ₱10 × 0.60 = ₱6.",
                "Selling price: ₱10 + ₱6 = ₱16.",
                "Check: sales of 24 × ₱16 = ₱384; ₱384 − ₱240 = ₱144 profit, which is 24 × ₱6."
              ],
              answer: "Sell each muffin at ₱16; the batch earns a profit of ₱144 if all are sold."
            },
            {
              title: "Using the 3-2-1 pie dough formula",
              problem: "A baker needs 600 g of pie dough for buko pies. How much flour, fat and water are needed?",
              steps: [
                "3 parts flour + 2 parts fat + 1 part water = 6 parts in all.",
                "One part = 600 g ÷ 6 = 100 g.",
                "Flour: 3 × 100 = 300 g. Fat: 2 × 100 = 200 g. Water: 1 × 100 = 100 g.",
                "Check: 300 + 200 + 100 = 600 g."
              ],
              answer: "300 g flour, 200 g fat and 100 g cold water."
            }
          ],
          terms: [
            ["pastry", "a dough of flour, fat and liquid, and the baked products made from it"],
            ["laminated dough", "dough folded many times around layers of butter, as in puff pastry"],
            ["foam cake", "a cake with little or no fat that rises from air beaten into eggs"],
            ["ganache", "a mixture of chocolate and cream used as an icing or filling"],
            ["overhead", "costs other than ingredients, such as fuel, electricity and labor"],
            ["unit cost", "the total cost of a batch divided by the number of pieces it yields"]
          ],
          points: [
            "Keep pastry ingredients cold and handle the dough lightly for a flaky result.",
            "Butter cakes use the creaming method; foam cakes rise from beaten eggs; chiffon combines oil and beaten egg whites.",
            "Cool products completely before icing or packing.",
            "Refrigerate products with cream, custard or egg fillings.",
            "Selling price = unit cost + markup, where unit cost includes ingredients, packaging and overhead."
          ]
        }
      ],
      questions: [
        ["Which flour has the most protein and is the best choice for yeast breads such as loaf bread?", "Bread flour", "Cake flour", "All-purpose flour", "Rice flour", 0, "Bread flour has about 12–14% protein, which forms the strong gluten that yeast breads need."],
        ["A recipe is leavened only with baking soda. Which ingredient must also be present for it to release gas?", "An acid ingredient such as buttermilk", "A strong flour such as bread flour", "A solid fat such as cold butter", "A sweetener such as white sugar", 0, "Baking soda is a chemical leavener that needs an acid and moisture to release carbon dioxide."],
        ["What is the correct way to measure flour with a measuring cup?", "Sift it, spoon it lightly into the cup, and level it with a straight edge", "Scoop it with the cup and pack it down firmly with a spoon", "Pour it into a liquid measuring cup and read it at eye level", "Fill the cup and tap it on the table until the flour settles", 0, "Flour should be sifted, spooned in lightly and leveled; packing or tapping puts too much flour in the cup."],
        ["In baker's percentage, a formula lists water at 65%. How much water is needed for 2,000 g of flour?", "1,300 g", "650 g", "1,350 g", "3,077 g", 0, "Each ingredient is a percentage of the flour weight: 0.65 × 2,000 = 1,300 g."],
        ["Which of these is a quick bread?", "Banana muffins", "Pandesal", "Ensaymada", "French bread", 1, "Muffins are leavened by baking powder or baking soda and baked right after mixing. The others are yeast breads."],
        ["In which mixing method is cold fat cut into the flour until it looks like coarse crumbs before the liquid is added?", "Biscuit method", "Creaming method", "Sponge method", "Straight dough method", 1, "The biscuit method cuts cold solid fat into flour; the bits of fat make the product flaky."],
        ["A loaf of bread came out with large holes, a sour smell and a collapsed top. What is the most likely cause?", "The dough was proofed for too long", "The dough had too much salt in it", "The oven was not hot enough", "The dough was divided unevenly", 1, "Overproofing lets the yeast produce too much gas and acid, giving big holes, a sour smell and a collapsed top."],
        ["A baker has 2,400 g of dough and divides it into 60 g pieces. How many pieces are made?", "40 pieces", "30 pieces", "45 pieces", "60 pieces", 1, "2,400 ÷ 60 = 40 pieces."],
        ["Which pastry is piped and baked into hollow shells for cream puffs and éclairs?", "Choux pastry", "Puff pastry", "Phyllo pastry", "Short crust pastry", 2, "Choux pastry is a soft cooked paste that puffs into hollow shells because of steam."],
        ["Why must baked products be cooled completely before they are packed?", "Warm products release moisture in the package, causing sogginess and molds", "Warm products continue to rise and will break out of the package", "Cooling makes the products sweeter and darker in color", "Cooling removes the allergens from the products", 2, "Moisture from warm products is trapped in the package, making them soggy and encouraging mold growth."],
        ["A batch of 30 cupcakes has a total cost of ₱450. With a 40% markup on cost, what is the selling price of one cupcake?", "₱21", "₱15", "₱19", "₱25", 2, "Unit cost = 450 ÷ 30 = ₱15. Markup = 15 × 0.40 = ₱6. Selling price = 15 + 6 = ₱21."],
        ["Using the 3-2-1 pie dough formula, how much fat is needed to make 900 g of dough?", "300 g", "450 g", "150 g", "200 g", 2, "3 + 2 + 1 = 6 parts, so one part is 900 ÷ 6 = 150 g. Fat is 2 parts: 2 × 150 = 300 g."]
      ]
    }
  }
});
